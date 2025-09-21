export const MESSAGES = {
  M01: '成功しました',
  M02: '不正なリクエストです',
  M03: '不正な値があります',
  M04: 'ログインに失敗しました',
  M05: '既に登録されているメールアドレスです',
} as const;

export const ERROR_MESSAGES = {
  SESSION: 'Internal Server Error: Failed to retrieve user_id from session',
  DUPLICATE_INPUT: 'Internal Server Error: Duplicate input values',
} as const;
