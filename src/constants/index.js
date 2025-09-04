// src/constants/index.js
import { Library, Smartphone, Search, ClipboardList } from 'lucide-react';

export const designTokens = {
  brand: { primary: '#8B2635', secondary: '#D4626A', tertiary: '#7A9BAE' },
  ui: { background: '#F8F7F4', surface: '#FFFFFF', border: '#EAE8E4', text: { primary: '#1A1A1A', secondary: '#666666', disabled: '#B3B3B3' } },
  semantic: { success: { main: '#1FB986', bg: '#E8F8F3' }, warning: { main: '#E59E26', bg: '#FEF3C7' }, error: { main: '#B91C1C', bg: '#FBEBEE' }, info: { main: '#3A5974', bg: '#E1E7EC' } },
  priority: { high: { color: '#8B2635', bg: '#FFEBED', border: '#8B2635' }, medium: { color: '#7A9BAE', bg: '#F0F5F9', border: '#7A9BAE' }, low: { color: '#6B7280', bg: '#F3F4F6', border: '#6B7280' } }
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 20
    }
  }
};

export const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

// --- Reusable Icon Components ---
export const BrandIcon = () => <Library size={18} />;
export const UXIcon = () => <Smartphone size={18} />;
export const ResearchIcon = () => <Search size={18} />;
export const AdminIcon = () => <ClipboardList size={18} />;