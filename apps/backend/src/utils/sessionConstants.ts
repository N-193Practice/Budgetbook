/**
 * セッション関連の定数
 */
export const SESSION_CONSTANTS = {
  // セッションタイムアウト（1時間）
  IDLE_TIMEOUT_MS: 60 * 60 * 1000,
  // セッション更新キー
  RENEWED_KEY: '__renewedAt',
} as const;
