/** TODO API疎通後削除 */
/**
 * SF-07の戻り値（ダミー用）
 * 2025-04,2025-05,2025-06の値を返す
 * それ以外が渡った場合statusCode:200, message:成功しましたとnullを返す
 * @param {string} date yyyy-mmで
 * @returns
 */
export default async function sendDummyDashboard(date: string) {
  switch (date) {
    case '2025-04':
      return {
        statusCode: 200,
        message: '成功しました',
        category_arrays: [
          {
            expense_category_total_array: [
              {
                type_id: 1,
                category_id: 10,
                category: '趣味',
                total_amount: 10000000,
              },
              {
                type_id: 1,
                category_id: 13,
                category: '住宅',
                total_amount: 100000,
              },
              {
                type_id: 1,
                category_id: 7,
                category: '食費',
                total_amount: 50000,
              },
              {
                type_id: 1,
                category_id: 8,
                category: '日用品',
                total_amount: 10000,
              },
              {
                type_id: 1,
                category_id: 12,
                category: '交通費',
                total_amount: 10000,
              },
            ],
            income_category_total_array: [
              {
                type_id: 0,
                category_id: 0,
                category: '給料',
                total_amount: 150000,
              },
            ],
          },
        ],

        daily_summary_array: [
          { income: null, expense: -8000000, occurred_date: '2025-04-01' },
          { income: null, expense: -4000, occurred_date: '2025-04-02' },
          { income: null, expense: -3000, occurred_date: '2025-04-03' },
          { income: null, expense: -1800, occurred_date: '2025-04-04' },
          { income: null, expense: -2200, occurred_date: '2025-04-05' },
          { income: null, expense: -1000000, occurred_date: '2025-04-06' },
          { income: null, expense: -20000, occurred_date: '2025-04-07' },
          { income: null, expense: -1100, occurred_date: '2025-04-08' },
          { income: null, expense: -1080000, occurred_date: '2025-04-13' },
          { income: null, expense: -50000, occurred_date: '2025-04-14' },
          { income: null, expense: -3000, occurred_date: '2025-04-20' },
          { income: null, expense: -150, occurred_date: '2025-04-22' },
          { income: 150000, expense: null, occurred_date: '2025-04-25' },
          { income: null, expense: -250, occurred_date: '2025-04-26' },
          { income: null, expense: -3000, occurred_date: '2025-04-29' },
          { income: null, expense: -1500, occurred_date: '2025-04-31' },
        ],

        monthly_summary: {
          income: 150000,
          expense: -10170000,
          balance: -10020000,
        },
      };
    case '2025-05':
      return {
        statusCode: 200,
        message: '成功しました',
        category_arrays: [
          {
            expense_category_total_array: [
              {
                type_id: 1,
                category_id: 13,
                category: '住宅',
                total_amount: 100000,
              },
              {
                type_id: 1,
                category_id: 7,
                category: '食費',
                total_amount: 99000,
              },
              {
                type_id: 1,
                category_id: 10,
                category: '趣味',
                total_amount: 52500,
              },
              {
                type_id: 1,
                category_id: 14,
                category: 'その他',
                total_amount: 5500,
              },
            ],
            income_category_total_array: [
              {
                type_id: 0,
                category_id: 0,
                category: '給料',
                total_amount: 200000,
              },
              {
                type_id: 0,
                category_id: 3,
                category: '副業',
                total_amount: 57000,
              },
            ],
          },
        ],

        daily_summary_array: [
          { income: 50000, expense: -8000, occurred_date: '2025-05-01' },
          { income: null, expense: -1000, occurred_date: '2025-05-04' },
          { income: null, expense: -5500, occurred_date: '2025-05-11' },
          { income: null, expense: -140000, occurred_date: '2025-05-12' },
          { income: null, expense: -150, occurred_date: '2025-05-13' },
          { income: 1000, expense: null, occurred_date: '2025-05-14' },
          { income: 200000, expense: -2350, occurred_date: '2025-05-20' },
          { income: null, expense: -100000, occurred_date: '2025-05-23' },
          { income: 6000, expense: null, occurred_date: '2025-05-24' },
        ],

        monthly_summary: {
          income: 257000,
          expense: -257000,
          balance: 0,
        },
      };

    case '2025-06':
      return {
        statusCode: 200,
        message: '成功しました',
        category_arrays: [
          {
            expense_category_total_array: [
              {
                type_id: 1,
                category_id: 13,
                category: '住宅',
                total_amount: 100000,
              },
              {
                type_id: 1,
                category_id: 7,
                category: '食費',
                total_amount: 35000,
              },
              {
                type_id: 1,
                category_id: 8,
                category: '日用品',
                total_amount: 20000,
              },
              {
                type_id: 1,
                category_id: 12,
                category: '交通費',
                total_amount: 20000,
              },
              {
                type_id: 1,
                category_id: 10,
                category: '趣味',
                total_amount: 10000,
              },
              {
                type_id: 1,
                category_id: 9,
                category: '光熱費・通信費',
                total_amount: 8000,
              },
              {
                type_id: 1,
                category_id: 11,
                category: '医療保険',
                total_amount: 3000,
              },
              {
                type_id: 1,
                category_id: 14,
                category: 'その他',
                total_amount: 0,
              },
            ],
            income_category_total_array: [
              {
                type_id: 0,
                category_id: 4,
                category: '不動産所得',
                total_amount: 1000000,
              },
              {
                type_id: 0,
                category_id: 5,
                category: '一時所得',
                total_amount: 500000,
              },
              {
                type_id: 0,
                category_id: 0,
                category: '給料',
                total_amount: 200000,
              },
              {
                type_id: 0,
                category_id: 1,
                category: '年金',
                total_amount: 100000,
              },
              {
                type_id: 0,
                category_id: 2,
                category: 'おこづかい',
                total_amount: 100000,
              },
              {
                type_id: 0,
                category_id: 3,
                category: '副業',
                total_amount: 50000,
              },
              {
                type_id: 0,
                category_id: 6,
                category: 'その他',
                total_amount: 2000,
              },
            ],
          },
        ],

        daily_summary_array: [
          { income: null, expense: -4000, occurred_date: '2025-06-01' },
          { income: null, expense: -300, occurred_date: '2025-06-05' },
          { income: 100000, expense: -1000, occurred_date: '2025-06-06' },
          { income: null, expense: 0, occurred_date: '2025-06-10' },
          { income: 0, expense: null, occurred_date: '2025-06-11' },
          { income: 152000, expense: -500, occurred_date: '2025-06-12' },
          { income: null, expense: -9100, occurred_date: '2025-06-13' },
          { income: 500000, expense: -25000, occurred_date: '2025-06-14' },
          { income: 500000, expense: -1000, occurred_date: '2025-06-15' },
          { income: null, expense: -10000, occurred_date: '2025-06-16' },
          { income: 50000, expense: null, occurred_date: '2025-06-18' },
          { income: 50000, expense: null, occurred_date: '2025-06-19' },
          { income: null, expense: -45000, occurred_date: '2025-06-20' },
          { income: 400000, expense: -100, occurred_date: '2025-06-24' },
          { income: 200000, expense: null, occurred_date: '2025-06-25' },
          { income: null, expense: -100000, occurred_date: '2025-06-30' },
        ],

        monthly_summary: {
          income: 1952000,
          expense: -196000,
          balance: 1755980,
        },
      };
    default: // 値を返さない
      return {
        statusCode: 200,
        message: '成功しました',
        category_arrays: null,
        daily_summary_array: null,
        monthly_summary: null,
      };
  }
}
