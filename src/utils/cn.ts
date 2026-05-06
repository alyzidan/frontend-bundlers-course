// ═══════════════════════════════════════════════════════════════
// utility to merge Tailwind CSS classes conditionally and intelligently
// use it in every component where you need to conditionally apply Tailwind classes
// ═══════════════════════════════════════════════════════════════

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// merges class names intelligently, allowing for conditional classes and deduplication
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
