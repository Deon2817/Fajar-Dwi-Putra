import { beforeEach, describe, expect, it } from 'vitest';
import { siteConfig } from '../config/site.js';
import {
  addArticle,
  addComment,
  changePassword,
  deleteArticle,
  deleteComment,
  enableLocalOwnerDemo,
  getArticle,
  getArticles,
  getComments,
  getCurrentUser,
  getReaderAccounts,
  getUsers,
  isOwner,
  loginUser,
  logoutUser,
  signupUser,
} from '../resources/js/lib/store.js';

const OWNER_EMAIL = siteConfig.email.toLowerCase();
const OWNER_NAME = siteConfig.name;

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe('owner claim protection (P0-01)', () => {
  it('isOwner requires both the owner role and the owner email', () => {
    expect(isOwner({ role: 'owner', email: OWNER_EMAIL })).toBe(true);
    expect(isOwner({ role: 'owner', email: OWNER_EMAIL.toUpperCase() })).toBe(true);
    expect(isOwner({ role: 'reader', email: OWNER_EMAIL })).toBe(false);
    expect(isOwner({ role: 'owner', email: 'someone@else.id' })).toBe(false);
    expect(isOwner({ role: 'owner' })).toBe(false);
    expect(isOwner(null)).toBe(false);
  });

  it('rejects public signup using the owner email', async () => {
    await expect(
      signupUser({ name: 'Impostor', email: OWNER_EMAIL, serviceInterest: 'Web', password: 'secret123' }),
    ).rejects.toThrow(/reserved for the site owner/i);

    await expect(
      signupUser({ name: OWNER_NAME, email: `  ${OWNER_EMAIL.toUpperCase()} `, serviceInterest: 'Web', password: 'secret123' }),
    ).rejects.toThrow(/reserved for the site owner/i);

    expect(getUsers()).toEqual([]);
    expect(getCurrentUser()).toBeNull();
  });

  it('creates public accounts as readers without owner rights', async () => {
    const user = await signupUser({
      name: 'Budi Santoso',
      email: 'Budi@Example.id',
      serviceInterest: 'Web Development',
      password: 'secret123',
    });
    expect(user.role).toBe('reader');
    expect(isOwner(user)).toBe(false);
    expect(getCurrentUser()).toMatchObject({ email: 'budi@example.id', role: 'reader' });
    expect(getCurrentUser()).not.toHaveProperty('passwordHash');
    expect(getReaderAccounts().map((item) => item.email)).toEqual(['budi@example.id']);
  });

  it('grandfathers legacy owner accounts that already stored owner name + email', () => {
    localStorage.setItem(
      'fajar_portfolio_users_v1',
      JSON.stringify([
        { id: 'usr_old_owner', name: OWNER_NAME, email: OWNER_EMAIL, passwordHash: 'x', createdAt: '2025-01-01T00:00:00.000Z' },
        { id: 'usr_old_friend', name: 'Old Friend', email: 'friend@example.id', createdAt: '2025-01-02T00:00:00.000Z' },
        { id: 'usr_old_impostor', name: 'Not Owner', email: OWNER_EMAIL, createdAt: '2025-01-03T00:00:00.000Z' },
      ]),
    );
    localStorage.setItem('fajar_portfolio_session_v1', 'usr_old_owner');

    const users = getUsers();
    expect(users.find((user) => user.id === 'usr_old_owner').role).toBe('owner');
    expect(users.find((user) => user.id === 'usr_old_friend').role).toBe('reader');
    expect(users.find((user) => user.id === 'usr_old_impostor').role).toBe('reader');
    expect(isOwner(getCurrentUser())).toBe(true);
  });

  it('enables the local owner demo explicitly and hides demo account from reader list', async () => {
    const owner = await enableLocalOwnerDemo();
    expect(owner.role).toBe('owner');
    expect(isOwner(getCurrentUser())).toBe(true);
    expect(getReaderAccounts()).toEqual([]);

    await changePassword({ currentPassword: '', newPassword: 'newpass123' });
    logoutUser();
    expect(getCurrentUser()).toBeNull();

    await expect(loginUser(OWNER_EMAIL, 'anything')).rejects.toThrow(/invalid email or password/i);
    await expect(loginUser(OWNER_EMAIL, 'newpass123')).resolves.toMatchObject({ role: 'owner', email: OWNER_EMAIL });

    await expect(
      changePassword({ currentPassword: 'wrong-password', newPassword: 'another123' }),
    ).rejects.toThrow(/current password is incorrect/i);
    await expect(
      changePassword({ currentPassword: 'newpass123', newPassword: 'newpass123' }),
    ).rejects.toThrow(/different from the current password/i);
    await changePassword({ currentPassword: 'newpass123', newPassword: 'another123' });
    logoutUser();
    await expect(loginUser(OWNER_EMAIL, 'newpass123')).rejects.toThrow(/invalid email or password/i);
    await expect(loginUser(OWNER_EMAIL, 'another123')).resolves.toMatchObject({ role: 'owner' });
  });

  it('does not let a reader change the owner password or publish content', async () => {
    const reader = await signupUser({
      name: 'Budi Santoso',
      email: 'budi@example.id',
      serviceInterest: 'Web Development',
      password: 'secret123',
    });

    await expect(changePassword({ currentPassword: 'secret123', newPassword: 'secret456' })).rejects.toThrow(
      /only the admin account/i,
    );
    expect(() =>
      addArticle({
        title: 'Reader post',
        excerpt: 'Should never be allowed to publish',
        content: 'This content is long enough to pass validation checks.',
        tags: ['Test'],
        author: reader,
      }),
    ).toThrow(/only fajar dwi putra can publish/i);
  });
});

describe('articles & comments permissions', () => {
  it('lets the owner publish, and only the owner delete, articles', async () => {
    const owner = await enableLocalOwnerDemo();
    const article = addArticle({
      title: 'Field notes on VLANs',
      excerpt: 'Lessons from segmenting four sites.',
      content: 'A detailed write-up about VLAN segmentation, trunking, and firewall rules.',
      tags: ['VLAN', 'MikroTik'],
      author: owner,
    });

    expect(getArticles().some((item) => item.id === article.id)).toBe(true);
    expect(getArticle(article.id).coverImage).toMatch(/assets\/articles\/.*\.svg$/);

    await expect(signupUser({ name: 'Budi', email: 'budi@example.id', serviceInterest: 'Web', password: 'secret123' })).resolves.toBeTruthy();
    const reader = getCurrentUser();
    expect(() => deleteArticle(article.id, reader)).toThrow(/only the site owner can delete/i);

    expect(deleteArticle(article.id, owner)).toBe(true);
    expect(getArticle(article.id)).toBeNull();
  });

  it('allows signed-in readers to comment and only the owner to delete comments', async () => {
    const owner = await enableLocalOwnerDemo();
    const article = addArticle({
      title: 'Hardening Wazuh rules',
      excerpt: 'Practical SIEM tuning notes.',
      content: 'How we tuned active response rules and reduced false positives in production.',
      tags: ['Wazuh'],
      author: owner,
    });

    expect(() =>
      addComment({ articleId: article.id, body: 'Nice write-up!', user: null }),
    ).toThrow(/must be signed in/i);

    const reader = await signupUser({
      name: 'Budi Santoso',
      email: 'budi@example.id',
      serviceInterest: 'Security',
      password: 'secret123',
    });
    const comment = addComment({ articleId: article.id, body: 'Nice write-up!', user: reader });
    expect(getComments(article.id).map((item) => item.id)).toEqual([comment.id]);

    expect(() => deleteComment(comment.id, reader)).toThrow(/only the site owner can delete/i);
    expect(deleteComment(comment.id, owner)).toBe(true);
    expect(getComments(article.id)).toEqual([]);
  });
});
