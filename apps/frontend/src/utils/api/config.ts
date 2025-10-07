/**
 * API設定
 */
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://budgetbook-backend.vercel.app',
  TIMEOUT: 10000, // 10秒
} as const;
