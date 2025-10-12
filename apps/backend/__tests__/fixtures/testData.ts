/**
 * テスト用の固定データ
 */

// テストユーザーデータ
export const testUsers = {
  user1: {
    user_name: 'testuser1',
    email: 'testuser1@example.com',
    password_hash: 'fae3b2133bde74c1bea5863f0b912eb8:d36da3dc519e65d8b1a8aaa3f14163d8',
    password: 'password123', // 暗号化前のパスワード（テスト用）
  },
  user2: {
    user_name: 'testuser2',
    email: 'testuser2@example.com',
    password_hash: 'e0c0c38968f04929ca7c5a94abc0bfbf:17afac7ccdabc0e317e190f4456c9ef6',
    password: 'password456',
  },
  user3: {
    user_name: 'testuser3',
    email: 'testuser3@example.com',
    password_hash: '32a76866137f4db8fa43c66ca03d616f:be912ae86f7ce1aacb53a562f25e7e34',
    password: 'password789',
  },
};

// テストカテゴリ名（実際のデータベースに存在するもの）
export const testCategories = {
  income: {
    salary: '給料',
    pension: '年金',
    allowance: 'おこづかい',
    sideJob: '副業',
    realEstate: '不動産所得',
    temporaryIncome: '一時所得',
    other: 'その他',
  },
  expense: {
    food: '食費',
    dailyGoods: '日用品',
    utility: '光熱費・通信費',
    hobby: '趣味',
    medical: '医療保険',
    transport: '交通費',
    housing: '住宅',
    other: 'その他',
  },
};

// テスト用の家計簿データファクトリー
export const createBudgetBookData = (overrides?: {
  type_id?: number;
  category_id?: number;
  amount?: number;
  comment?: string;
  occurred_date?: string;
}) => ({
  type_id: overrides?.type_id ?? 1,
  category_id: overrides?.category_id ?? 1,
  amount: overrides?.amount ?? 1000,
  comment: overrides?.comment ?? 'テストコメント',
  occurred_date: overrides?.occurred_date ?? '2025-06-15',
});

// タイプID定数
export const TYPE_ID = {
  INCOME: 0,
  EXPENSE: 1,
} as const;

// 日付ヘルパー
export const testDates = {
  today: new Date(),
  yesterday: new Date(Date.now() - 24 * 60 * 60 * 1000),
  lastWeek: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  lastMonth: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  lastYear: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000),
  createDate: (year: number, month: number, day: number) => new Date(year, month - 1, day),
};

// エラーメッセージ
export const errorMessages = {
  userNotFound: 'ユーザーが見つかりません',
  budgetbookNotFound: '家計簿データが見つかりません',
  invalidInput: '無効な入力です',
  unauthorized: '認証が必要です',
  forbidden: 'アクセスが禁止されています',
};

// JWT用のテストデータ
export const jwtTestData = {
  validUserId: 1,
  validEmail: 'testuser1@example.com',
  expiredToken: 'expired.jwt.token',
  invalidToken: 'invalid.token.format',
};

