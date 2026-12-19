import { seedArticles, seedComments } from '../../../app/Data/articles.js';
import { siteConfig } from '../../../config/site.js';
import { assetUrl, publicAsset, sanitizeImageUrl } from './utils.js';

const OWNER_NAME = siteConfig.name.trim().toLowerCase();
const OWNER_EMAIL = siteConfig.email.trim().toLowerCase();
const OWNER_ROLE = 'owner';
const READER_ROLE = 'reader';
const LOCAL_OWNER_ID = 'usr_owner_local';

const OWNER_EMAIL_ERROR =
  'This email address is reserved for the site owner and cannot be registered through public signup.';

/**
 * Otorisasi owner hanya untuk akun dengan role `owner` + email owner.
 * Akun pembaca hasil signup selalu ber-role `reader`, sehingga pendaftaran publik
 * tidak bisa menghasilkan hak owner.
 */
export function isOwner(user) {
  if (!user) return false;
  return user.role === OWNER_ROLE && String(user.email || '').trim().toLowerCase() === OWNER_EMAIL;
}

const KEYS = {
  users: 'fajar_portfolio_users_v1',
  session: 'fajar_portfolio_session_v1',
  articles: 'fajar_portfolio_articles_v1',
  comments: 'fajar_portfolio_comments_v1',
};

const PENDING_COMMENT_KEY = 'fajar_portfolio_pending_comment_v1';
const SEED_VERSION_KEY = 'fajar_portfolio_seed_version_v1';
const CURRENT_SEED_VERSION = 3;

const COVER_TOPICS = [
  {
    image: '/assets/articles/zero-trust-homelab.svg',
    pattern: /zero[- ]trust|security|keamanan|wazuh|kali|siem|cyber|firewall|tunnel|cloudflare|hardening|auth|password/gi,
  },
  {
    image: '/assets/articles/multi-site-vlan-segmentation.svg',
    pattern: /vlan|mikrotik|router|routing|jaringan|network|networking|proxmox|infrastruct|multi-site|switch|server/gi,
  },
  {
    image: '/assets/articles/local-ai-automation-pipeline.svg',
    pattern: /automation|otomasi|n8n|ollama|llm|pipeline|tts|kokoro|\bai\b|bot|workflow|webhook/gi,
  },
  {
    image: '/assets/articles/admin-console.svg',
    pattern: /admin|panel|website|web|portfolio|journal|artikel|article|static|full-stack|deploy|qa/gi,
  },
];

export function inferArticleCover(article) {
  const haystack = [
    article?.title,
    article?.excerpt,
    article?.content,
    ...(Array.isArray(article?.tags) ? article.tags : []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  let bestImage = '';
  let bestScore = 0;
  COVER_TOPICS.forEach((topic) => {
    const matches = haystack.match(topic.pattern);
    const score = matches ? matches.length : 0;
    if (score > bestScore) {
      bestScore = score;
      bestImage = topic.image;
    }
  });
  return assetUrl(bestImage || '/assets/articles/blueprint-notes.svg');
}

export function getArticleCover(article) {
  return publicAsset(article?.coverImage) || inferArticleCover(article);
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    // Storage can be unavailable or full (e.g. private browsing / large uploads). The UI reports failures where relevant.
    return false;
  }
}

function readSession() {
  try {
    return localStorage.getItem(KEYS.session);
  } catch {
    return null;
  }
}

function writeSession(userId) {
  try {
    if (userId) localStorage.setItem(KEYS.session, userId);
    else localStorage.removeItem(KEYS.session);
  } catch {
    // Ignore storage failures.
  }
}

function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    serviceInterest: user.serviceInterest,
    role: user.role === OWNER_ROLE ? OWNER_ROLE : READER_ROLE,
    createdAt: user.createdAt,
  };
}

async function hashPassword(password) {
  const input = `fajar-portfolio::${password}`;
  if (globalThis.crypto && globalThis.crypto.subtle) {
    const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }
  let hash = 5381;
  for (let index = 0; index < input.length; index += 1) {
    hash = ((hash << 5) + hash) ^ input.charCodeAt(index);
  }
  return `fallback-${(hash >>> 0).toString(16)}`;
}

/**
 * Baca daftar user dari localStorage dan migrasikan data demo lama:
 * - akun lama tanpa `role` yang nama+email-nya cocok dengan owner di-grandfather sebagai owner
 *   (hanya berlaku untuk data yang sudah tersimpan di browser ini; signup publik kini selalu ditolak untuk email owner);
 * - akun lain tanpa `role` ditandai `reader`.
 */
export function getUsers() {
  const raw = readJson(KEYS.users, []);
  const users = Array.isArray(raw) ? raw : [];
  let changed = false;
  const migrated = users.map((user) => {
    if (!user || typeof user !== 'object') return user;
    if (!user.role) {
      changed = true;
      const legacyOwner =
        String(user.email || '').trim().toLowerCase() === OWNER_EMAIL &&
        String(user.name || '').trim().toLowerCase() === OWNER_NAME;
      return { ...user, role: legacyOwner ? OWNER_ROLE : READER_ROLE };
    }
    return user;
  });
  if (changed) writeJson(KEYS.users, migrated);
  return migrated;
}

export function getCurrentUser() {
  const userId = readSession();
  if (!userId) return null;
  return sanitizeUser(getUsers().find((user) => user.id === userId));
}

export async function signupUser({ name, email, serviceInterest, password }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanService = String(serviceInterest || '').trim();

  if (cleanName.length < 2) throw new Error('Name must be at least 2 characters.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error('Please enter a valid email address.');
  if (!cleanService) throw new Error('Please select a service interest.');
  if (String(password || '').length < 6) throw new Error('Password must be at least 6 characters.');
  if (cleanEmail === OWNER_EMAIL) throw new Error(OWNER_EMAIL_ERROR);

  const users = getUsers();
  if (users.some((user) => user.email === cleanEmail)) {
    throw new Error('An account with this email already exists. Please sign in instead.');
  }

  const user = {
    id: `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    name: cleanName,
    email: cleanEmail,
    serviceInterest: cleanService,
    role: READER_ROLE,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  writeJson(KEYS.users, users);
  writeSession(user.id);
  return sanitizeUser(user);
}

export async function loginUser(email, password) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const users = getUsers();
  const user = users.find((item) => item.email === cleanEmail);
  if (!user) throw new Error('Invalid email or password.');
  if (!user.passwordHash) {
    throw new Error('This local demo owner account has no password yet. Use “Enter owner console (demo)” or set a password from Admin.');
  }
  const passwordHash = await hashPassword(password);
  if (user.passwordHash !== passwordHash) throw new Error('Invalid email or password.');
  writeSession(user.id);
  return sanitizeUser(user);
}

export function logoutUser() {
  writeSession(null);
}

export function getReaderAccounts() {
  return getUsers()
    .filter((user) => user.role !== OWNER_ROLE)
    .map(sanitizeUser)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

/**
 * Mode demo lokal (sementara sampai backend P0-01 dipilih): aktifkan sesi owner lokal di browser ini.
 * Tidak ada data yang dikirim ke server; semua data tetap di localStorage browser pengunjung.
 */
export async function enableLocalOwnerDemo() {
  const users = getUsers();
  let owner = users.find((user) => user.role === OWNER_ROLE && user.email === OWNER_EMAIL);
  if (!owner) {
    owner = {
      id: LOCAL_OWNER_ID,
      name: siteConfig.name,
      email: OWNER_EMAIL,
      serviceInterest: 'Site Owner (local demo)',
      role: OWNER_ROLE,
      passwordHash: '',
      localDemo: true,
      createdAt: new Date().toISOString(),
    };
    users.push(owner);
    writeJson(KEYS.users, users);
  }
  writeSession(owner.id);
  return sanitizeUser(owner);
}

export async function changePassword({ currentPassword, newPassword }) {
  const current = getCurrentUser();
  if (!current) throw new Error('You must be signed in.');
  if (!isOwner(current)) throw new Error('Only the admin account can change the password.');
  if (String(newPassword || '').length < 6) throw new Error('New password must be at least 6 characters.');

  const users = getUsers();
  const index = users.findIndex((user) => user.id === current.id);
  if (index === -1) throw new Error('Account not found.');
  const storedHash = String(users[index].passwordHash || '');
  const currentHash = await hashPassword(String(currentPassword || ''));
  if (storedHash && storedHash !== currentHash) throw new Error('Current password is incorrect.');
  if (storedHash && currentPassword === newPassword) throw new Error('New password must be different from the current password.');

  users[index].passwordHash = await hashPassword(newPassword);
  users[index].localDemo = false;
  writeJson(KEYS.users, users);
  return true;
}

function cloneSeedArticle(article) {
  return { ...article, tags: [...article.tags] };
}

function getArticlesRaw() {
  let articles = readJson(KEYS.articles, null);
  if (!Array.isArray(articles)) {
    articles = seedArticles.map(cloneSeedArticle);
    writeJson(KEYS.articles, articles);
    writeJson(SEED_VERSION_KEY, CURRENT_SEED_VERSION);
    return articles;
  }

  const storedSeedVersion = Number(readJson(SEED_VERSION_KEY, 1)) || 1;
  if (storedSeedVersion < CURRENT_SEED_VERSION) {
    const migrated = articles.map((article) => {
      const seed = seedArticles.find((item) => item.id === article.id);
      if (!seed) {
        return { ...article, coverImage: sanitizeImageUrl(article.coverImage) || inferArticleCover(article) };
      }
      const patched = { ...article };
      if (!sanitizeImageUrl(patched.coverImage) && seed.coverImage) patched.coverImage = seed.coverImage;
      if (seed.content.includes('![') && !String(patched.content || '').includes('![')) patched.content = seed.content;
      return patched;
    });
    seedArticles.forEach((seed) => {
      if (!migrated.some((article) => article.id === seed.id)) migrated.push(cloneSeedArticle(seed));
    });
    articles = migrated.map((article) =>
      sanitizeImageUrl(article.coverImage) ? article : { ...article, coverImage: inferArticleCover(article) },
    );
    writeJson(KEYS.articles, articles);
    writeJson(SEED_VERSION_KEY, CURRENT_SEED_VERSION);
  }
  return articles;
}

export function getArticles() {
  return [...getArticlesRaw()].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getArticle(id) {
  return getArticlesRaw().find((article) => article.id === id) || null;
}

export function addArticle({ title, excerpt, content, tags, author, coverImage = '' }) {
  const cleanTitle = String(title || '').trim();
  const cleanExcerpt = String(excerpt || '').trim();
  const cleanContent = String(content || '').trim();
  const cleanCoverImage = sanitizeImageUrl(coverImage);
  const cleanTags = (Array.isArray(tags) ? tags : [])
    .map((tag) => String(tag).trim())
    .filter(Boolean)
    .slice(0, 6);
  const resolvedCover =
    cleanCoverImage || inferArticleCover({ title: cleanTitle, excerpt: cleanExcerpt, content: cleanContent, tags: cleanTags });

  if (cleanTitle.length < 4) throw new Error('Title must be at least 4 characters.');
  if (cleanExcerpt.length < 10) throw new Error('Excerpt must be at least 10 characters.');
  if (cleanContent.length < 20) throw new Error('Article content must be at least 20 characters.');
  if (!author) throw new Error('You must be signed in to publish an article.');
  if (!isOwner(author)) throw new Error('Only Fajar Dwi Putra can publish articles.');

  const article = {
    id: `art_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    title: cleanTitle,
    excerpt: cleanExcerpt,
    content: cleanContent,
    coverImage: resolvedCover,
    tags: cleanTags.length ? cleanTags : ['Notes'],
    author: author.name,
    authorId: author.id,
    createdAt: new Date().toISOString(),
  };
  const articles = getArticlesRaw();
  articles.push(article);
  if (!writeJson(KEYS.articles, articles)) {
    throw new Error('Browser storage is full or unavailable. Try a smaller cover image or clear site data.');
  }
  return article;
}

export function deleteArticle(articleId, user) {
  if (!isOwner(user)) throw new Error('Only the site owner can delete articles.');
  const articles = getArticlesRaw();
  const nextArticles = articles.filter((article) => article.id !== articleId);
  if (nextArticles.length === articles.length) throw new Error('Article not found.');
  writeJson(KEYS.articles, nextArticles);
  const nextComments = getCommentsRaw().filter((comment) => comment.articleId !== articleId);
  writeJson(KEYS.comments, nextComments);
  return true;
}

function getCommentsRaw() {
  let comments = readJson(KEYS.comments, null);
  if (!Array.isArray(comments)) {
    comments = seedComments.map((comment) => ({ ...comment }));
    writeJson(KEYS.comments, comments);
  }
  return comments;
}

export function getAllComments() {
  return [...getCommentsRaw()];
}

export function getComments(articleId) {
  return getCommentsRaw()
    .filter((comment) => comment.articleId === articleId)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}

export function addComment({ articleId, body, user }) {
  const cleanBody = String(body || '').trim();
  if (!cleanBody) throw new Error('Comment cannot be empty.');
  if (cleanBody.length > 2000) throw new Error('Comment must be 2000 characters or fewer.');
  if (!user) throw new Error('You must be signed in to comment.');
  if (!getArticle(articleId)) throw new Error('Article not found.');

  const comment = {
    id: `cmt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    articleId,
    userId: user.id,
    author: user.name,
    serviceInterest: user.serviceInterest,
    body: cleanBody,
    createdAt: new Date().toISOString(),
  };
  const comments = getCommentsRaw();
  comments.push(comment);
  if (!writeJson(KEYS.comments, comments)) {
    throw new Error('Browser storage is full or unavailable. Unable to save the comment.');
  }
  return comment;
}

export function deleteComment(commentId, user) {
  if (!isOwner(user)) throw new Error('Only the site owner can delete comments.');
  const comments = getCommentsRaw();
  const nextComments = comments.filter((comment) => comment.id !== commentId);
  if (nextComments.length === comments.length) throw new Error('Comment not found.');
  writeJson(KEYS.comments, nextComments);
  return true;
}

export function setPendingComment(pending) {
  try {
    sessionStorage.setItem(PENDING_COMMENT_KEY, JSON.stringify(pending));
  } catch {
    // Ignore storage failures.
  }
}

export function getPendingComment() {
  try {
    const raw = sessionStorage.getItem(PENDING_COMMENT_KEY);
    if (!raw) return null;
    const pending = JSON.parse(raw);
    if (!pending || typeof pending.articleId !== 'string' || typeof pending.body !== 'string') return null;
    return pending;
  } catch {
    return null;
  }
}

export function clearPendingComment() {
  try {
    sessionStorage.removeItem(PENDING_COMMENT_KEY);
  } catch {
    // Ignore storage failures.
  }
}
