/**
 * budgetbookType の型テスト
 * TypeScriptの型が正しく定義されているかを確認
 */

import type { budgetbookType } from '../../types/budgetbookType';

describe('budgetbookType', () => {
  it('有効なbudgetbookTypeオブジェクトを作成できる', () => {
    const validBudgetbook: budgetbookType = {
      id: 1,
      type_id: 1,
      category_id: 1,
      category: '食費',
      amount: 1000,
      comment: 'テストコメント',
      occurred_date: '2025-06-15',
    };

    expect(validBudgetbook.id).toBe(1);
    expect(validBudgetbook.type_id).toBe(1);
    expect(validBudgetbook.category_id).toBe(1);
    expect(validBudgetbook.category).toBe('食費');
    expect(validBudgetbook.amount).toBe(1000);
    expect(validBudgetbook.comment).toBe('テストコメント');
    expect(validBudgetbook.occurred_date).toBe('2025-06-15');
  });

  it('commentがnullの場合も有効', () => {
    const budgetbookWithNullComment: budgetbookType = {
      id: 2,
      type_id: 0,
      category_id: 2,
      category: '給料',
      amount: 250000,
      comment: null,
      occurred_date: '2025-06-25',
    };

    expect(budgetbookWithNullComment.comment).toBeNull();
  });

  it('収入データ（type_id: 0）を表現できる', () => {
    const income: budgetbookType = {
      id: 3,
      type_id: 0,
      category_id: 1,
      category: '給料',
      amount: 250000,
      comment: '月給',
      occurred_date: '2025-06-25',
    };

    expect(income.type_id).toBe(0);
  });

  it('支出データ（type_id: 1）を表現できる', () => {
    const expense: budgetbookType = {
      id: 4,
      type_id: 1,
      category_id: 1,
      category: '食費',
      amount: 5000,
      comment: 'スーパーマーケット',
      occurred_date: '2025-06-15',
    };

    expect(expense.type_id).toBe(1);
  });

  it('金額が0円の場合も有効', () => {
    const zeroBudgetbook: budgetbookType = {
      id: 5,
      type_id: 1,
      category_id: 1,
      category: '食費',
      amount: 0,
      comment: '0円テスト',
      occurred_date: '2025-06-15',
    };

    expect(zeroBudgetbook.amount).toBe(0);
  });

  it('大きな金額を表現できる', () => {
    const largeBudgetbook: budgetbookType = {
      id: 6,
      type_id: 0,
      category_id: 1,
      category: '給料',
      amount: 9999999,
      comment: '大きな金額',
      occurred_date: '2025-06-25',
    };

    expect(largeBudgetbook.amount).toBe(9999999);
  });

  it('日付が文字列形式である', () => {
    const budgetbook: budgetbookType = {
      id: 7,
      type_id: 1,
      category_id: 1,
      category: '食費',
      amount: 1000,
      comment: 'テスト',
      occurred_date: '2025-06-15',
    };

    expect(typeof budgetbook.occurred_date).toBe('string');
    expect(budgetbook.occurred_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('カテゴリ名が日本語である', () => {
    const categories = ['食費', '日用品', '光熱費・通信費', '趣味', '給料', '年金'];

    categories.forEach((category) => {
      const budgetbook: budgetbookType = {
        id: 1,
        type_id: 1,
        category_id: 1,
        category: category,
        amount: 1000,
        comment: 'テスト',
        occurred_date: '2025-06-15',
      };

      expect(budgetbook.category).toBe(category);
    });
  });

  it('配列として扱える', () => {
    const budgetbooks: budgetbookType[] = [
      {
        id: 1,
        type_id: 1,
        category_id: 1,
        category: '食費',
        amount: 1000,
        comment: 'テスト1',
        occurred_date: '2025-06-15',
      },
      {
        id: 2,
        type_id: 0,
        category_id: 2,
        category: '給料',
        amount: 250000,
        comment: 'テスト2',
        occurred_date: '2025-06-25',
      },
    ];

    expect(budgetbooks).toHaveLength(2);
    expect(budgetbooks[0].id).toBe(1);
    expect(budgetbooks[1].id).toBe(2);
  });
});



