import {
  Activity,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Equal,
  Image,
  KeyRound,
  Layers,
  LogIn,
  LogOut,
  PenLine,
  ScanSearch,
  Send,
  Share2,
  Terminal,
  Trash2,
  X,
  createIcons,
} from 'lucide';

// Hanya ikon yang benar-benar dipakai situs ini yang dibundel (tree-shakeable).
const iconSet = {
  Activity,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Equal,
  Image,
  KeyRound,
  Layers,
  LogIn,
  LogOut,
  PenLine,
  ScanSearch,
  Send,
  Share2,
  Terminal,
  Trash2,
  X,
};

export function refreshIcons(root) {
  createIcons({ icons: iconSet, root: root || document, nameAttr: 'data-lucide' });
}
