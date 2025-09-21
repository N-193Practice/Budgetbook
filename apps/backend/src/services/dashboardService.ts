import prisma from '../config/prisma';
import {
  BudgetBookWithRelations,
  CategoryTotal,
  DailySummary,
  DashboardData,
} from 'shared';

/**
 * 指定されたユーザーIDでユーザー情報を取得する
 * @param userId - ログイン中のユーザーID
 * @returns ユーザー情報（なければ null）
 */
export const findUserById = async (
  userId: number
): Promise<{
  email: string;
  user_name: string;
  password_hash: string;
} | null> => {
  return await prisma.user.findUnique({
    where: { id: userId },
    select: {
      user_name: true,
      email: true,
      password_hash: true,
    },
  });
};

/**
 * ユーザーIDに紐づく家計簿データのうち対象期間内のデータを取得し、紐づくカテゴリ名を取得する
 * @param userId ユーザーID
 * @param startDate 開始日
 * @param endDate 終了日
 * @returns 家計簿データとカテゴリ情報を含む
 */
export const getBudgetbookWithCategoryByPeriod = async (
  userId: number,
  startDate: Date,
  endDate: Date
): Promise<BudgetBookWithRelations[]> => {
  return await prisma.budgetBook.findMany({
    where: {
      user_id: userId,
      occurred_date: {
        gte: startDate,
        lte: endDate,
      },
    },
    include: {
      category: true,
      type: true,
    },
    orderBy: {
      occurred_date: 'asc',
    },
  });
};

/**
 * カテゴリごと合計金額を計算する
 * カテゴリの合計金額を高い順に並び替える
 * @param budgetBooks 家計簿データ
 * @param typeId 種別ID（0: 収入, 1: 支出）
 * @returns カテゴリごとの合計金額配列（金額降順、同額時はカテゴリID昇順）
 */
export const calculateCategoryTotals = (
  budgetBooks: BudgetBookWithRelations[],
  typeId: number
): CategoryTotal[] => {
  const categoryMap = new Map<
    number,
    {
      category_id: number;
      category: string;
      total_amount: number;
      type_id: number;
    }
  >();

  /**
   * 計算対象内にデータがなかったカテゴリは除外する
   */
  budgetBooks.forEach((book) => {
    if (book.type_id === typeId) {
      const key = book.category_id;
      if (categoryMap.has(key)) {
        categoryMap.get(key)!.total_amount += book.amount;
      } else {
        categoryMap.set(key, {
          category_id: book.category_id,
          category: book.category.category,
          total_amount: book.amount,
          type_id: book.type_id,
        });
      }
    }
  });

  /**
   * カテゴリの合計金額を高い順に並び替える
   * 同額の場合、カテゴリID基準で昇順にする
   */
  return Array.from(categoryMap.values())
    .sort((a, b) => {
      if (b.total_amount !== a.total_amount) {
        return b.total_amount - a.total_amount;
      }
      return a.category_id - b.category_id;
    })
    .map((item) => ({
      type_id: item.type_id,
      category_id: item.category_id,
      category: item.category,
      total_amount: item.total_amount,
    }));
};

/**
 * 日ごとの収入・支出の合計金額を計算しつつ、月の収入・支出の合計金額を計算する
 * 月の収入・支出の金額から収支を計算する
 * @param budgetBooks 家計簿データ
 * @returns 日別サマリーと月次サマリー
 */
export const calculateDailyAndMonthlyTotals = (
  budgetBooks: BudgetBookWithRelations[]
): {
  dailySummaries: DailySummary[];
  monthlySummary: { income: number; expense: number; balance: number };
} => {
  const dailyMap = new Map<string, { income: number; expense: number }>();
  let monthlyIncome = 0;
  let monthlyExpense = 0;

  /**
   * 計算対象内にデータがなかった場合は、除外する
   */
  budgetBooks.forEach((book) => {
    const dateStr = book.occurred_date.toISOString().split('T')[0];

    if (!dailyMap.has(dateStr)) {
      dailyMap.set(dateStr, { income: 0, expense: 0 });
    }

    const daily = dailyMap.get(dateStr)!;

    if (book.type_id === 0) {
      daily.income += book.amount;
      monthlyIncome += book.amount;
    } else if (book.type_id === 1) {
      daily.expense += book.amount;
      monthlyExpense += book.amount;
    }
  });

  /**
   * 日付基準で昇順にし、支出はマイナスになる場合、マイナスをつける
   */
  const dailySummaries: DailySummary[] = Array.from(dailyMap.entries())
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([date, totals]) => ({
      income: totals.income,
      expense: totals.expense > 0 ? -totals.expense : totals.expense,
      occurred_date: date,
    }));

  /**
   * 月の収入・支出の金額から収支を計算する
   * 支出・収支について、マイナスになる場合、マイナスをつける
   */
  const balance = monthlyIncome - monthlyExpense;

  return {
    dailySummaries,
    monthlySummary: {
      income: monthlyIncome,
      expense: monthlyExpense > 0 ? -monthlyExpense : monthlyExpense,
      balance: balance,
    },
  };
};

/**
 * ダッシュボード用データに整形し返却する
 * @param budgetBooks 家計簿データ
 * @returns ダッシュボードデータ
 */
export const generateDashboardData = (
  budgetBooks: BudgetBookWithRelations[]
): DashboardData => {
  // 収入のカテゴリごとの合計金額を計算し、金額が高い順に並び替える
  const incomeCategoryTotals = calculateCategoryTotals(budgetBooks, 0); // 収入: type_id = 0

  // 支出のカテゴリごとの合計金額を計算し、金額が高い順に並び替える
  const expenseCategoryTotals = calculateCategoryTotals(budgetBooks, 1); // 支出: type_id = 1

  // 日ごとの合計金額を計算する。月の収入・支出・収支も計算する
  const { dailySummaries, monthlySummary } =
    calculateDailyAndMonthlyTotals(budgetBooks);

  // データを返却する
  return {
    category_arrays: {
      income_category_total_array: incomeCategoryTotals,
      expense_category_total_array: expenseCategoryTotals,
    },
    daily_summary_array: dailySummaries,
    monthly_summary: monthlySummary,
  };
};
