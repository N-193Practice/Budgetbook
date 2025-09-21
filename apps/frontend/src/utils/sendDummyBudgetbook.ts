/**TODO API実装後削除 */

/**
 * ダミーデータ一覧
 * 年月、特定のidからデータを取得するためのデータ群
 * ダミーデータに変更を加える場合はここを変更する
 * 並び替えは関数で行うので記入順は気にしなくてよい
 */
const BudgetBookData = [
  {
    id: 1,
    type_id: 0,
    category_id: 0,
    category: '給料',
    amount: 250_000,
    comment: null,
    occurred_date: '2025-04-15',
  },
  {
    id: 2,
    type_id: 0,
    category_id: 1,
    category: '年金',
    amount: 110_000,
    comment: null,
    occurred_date: '2025-04-13',
  },
  {
    id: 3,
    type_id: 0,
    category_id: 2,
    category: 'おこづかい',
    amount: 5_000,
    comment: null,
    occurred_date: '2025-04-03',
  },
  {
    id: 4,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 50_000,
    comment: null,
    occurred_date: '2025-04-27',
  },
  {
    id: 5,
    type_id: 0,
    category_id: 4,
    category: '不動産所得',
    amount: 300_000,
    comment: null,
    occurred_date: '2025-04-27',
  },
  {
    id: 6,
    type_id: 0,
    category_id: 5,
    category: '一時所得',
    amount: 30_000,
    comment: '祝い金',
    occurred_date: '2025-04-06',
  },
  {
    id: 7,
    type_id: 0,
    category_id: 6,
    category: 'その他',
    amount: 100_000,
    comment: '株',
    occurred_date: '2025-04-10',
  },
  {
    id: 8,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 600,
    comment: '昼食',
    occurred_date: '2025-04-08',
  },
  {
    id: 9,
    type_id: 1,
    category_id: 8,
    category: '日用品',
    amount: 3_000,
    comment: null,
    occurred_date: '2025-04-09',
  },
  {
    id: 10,
    type_id: 1,
    category_id: 9,
    category: '光熱費・通信費',
    amount: 120_000,
    comment: null,
    occurred_date: '2025-04-10',
  },
  {
    id: 11,
    type_id: 1,
    category_id: 10,
    category: '趣味',
    amount: 30_000,
    comment: '小旅行',
    occurred_date: '2025-04-11',
  },
  {
    id: 12,
    type_id: 1,
    category_id: 11,
    category: '医療保険',
    amount: 98_000,
    comment: null,
    occurred_date: '2025-04-12',
  },
  {
    id: 13,
    type_id: 1,
    category_id: 12,
    category: '交通費',
    amount: 3_000,
    comment: '交通ICカードチャージ',
    occurred_date: '2025-04-13',
  },
  {
    id: 14,
    type_id: 1,
    category_id: 13,
    category: '住宅',
    amount: 120_000,
    comment: '家賃',
    occurred_date: '2025-04-27',
  },
  {
    id: 15,
    type_id: 1,
    category_id: 14,
    category: 'その他',
    amount: 12_000,
    comment: '株',
    occurred_date: '2025-04-15',
  },
  {
    id: 16,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 30_000,
    comment: null,
    occurred_date: '2025-04-16',
  },
  {
    id: 17,
    type_id: 0,
    category_id: 5,
    category: '一時所得',
    amount: 3_000,
    comment: null,
    occurred_date: '2025-04-17',
  },
  {
    id: 18,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-04-17',
  },
  {
    id: 19,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-04-19',
  },
  {
    id: 20,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-04-20',
  },
  {
    id: 21,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-04-21',
  },
  {
    id: 22,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-04-22',
  },
  {
    id: 23,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-04-23',
  },
  {
    id: 24,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-05-01',
  },
  {
    id: 25,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-05-02',
  },
  {
    id: 26,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-05-03',
  },
  {
    id: 27,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-05-04',
  },
  {
    id: 28,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-05-05',
  },
  {
    id: 29,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-05-06',
  },
  {
    id: 30,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-05-07',
  },
  {
    id: 31,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-05-08',
  },
  {
    id: 32,
    type_id: 1,
    category_id: 7,
    category: '食費',
    amount: 680,
    comment: '昼食',
    occurred_date: '2025-05-09',
  },
  {
    id: 33,
    type_id: 1,
    category_id: 14,
    category: 'その他',
    amount: 0,
    comment: null,
    occurred_date: '2025-05-10',
  },
  {
    id: 34,
    type_id: 1,
    category_id: 13,
    category: '住宅',
    amount: 100_000,
    comment: null,
    occurred_date: '2025-05-11',
  },
  {
    id: 35,
    type_id: 1,
    category_id: 14,
    category: 'その他',
    amount: 1_000_000,
    comment: '株',
    occurred_date: '2025-05-12',
  },
  {
    id: 36,
    type_id: 0,
    category_id: 0,
    category: '給料',
    amount: 250_000,
    comment: null,
    occurred_date: '2025-06-15',
  },
  {
    id: 37,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 3_000,
    comment: null,
    occurred_date: '2025-06-01',
  },
  {
    id: 38,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 50_000,
    comment: null,
    occurred_date: '2025-06-02',
  },
  {
    id: 39,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 3_500,
    comment: null,
    occurred_date: '2025-06-03',
  },
  {
    id: 40,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 6_000,
    comment: null,
    occurred_date: '2025-06-04',
  },
  {
    id: 41,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 4_520,
    comment: null,
    occurred_date: '2025-06-05',
  },
  {
    id: 42,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 8_000,
    comment: null,
    occurred_date: '2025-06-06',
  },
  {
    id: 43,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 7_000,
    comment: null,
    occurred_date: '2025-06-07',
  },
  {
    id: 44,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 68_310,
    comment: null,
    occurred_date: '2025-06-08',
  },
  {
    id: 45,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 3_000,
    comment: null,
    occurred_date: '2025-06-09',
  },
  {
    id: 46,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 7_800,
    comment: null,
    occurred_date: '2025-06-10',
  },
  {
    id: 47,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 9_800,
    comment: null,
    occurred_date: '2025-06-11',
  },
  {
    id: 48,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 1_000_000,
    comment: null,
    occurred_date: '2025-06-12',
  },
  {
    id: 49,
    type_id: 0,
    category_id: 5,
    category: '一時所得',
    amount: 3_000,
    comment: '祝い金',
    occurred_date: '2025-06-13',
  },
  {
    id: 50,
    type_id: 0,
    category_id: 3,
    category: '副業',
    amount: 3_000,
    comment: null,
    occurred_date: '2025-06-14',
  },
  {
    id: 51,
    type_id: 0,
    category_id: 6,
    category: 'その他',
    amount: 0,
    comment: null,
    occurred_date: '2025-06-15',
  },
  {
    id: 52,
    type_id: 1,
    category_id: 9,
    category: '光熱費・通信費',
    amount: 1_000_000,
    comment: '先月の支払いの延滞による追加徴収',
    occurred_date: '2025-04-30',
  },
];

/**
 * BF-08の戻り値(ダミー用)
 * 2025-04,2025-05,2025-06の値または、特定のIDの値を返す
 * それ以外が渡った場合statusCode:200, message:成功しましたとnullを返す
 * 引数がない、両方受け渡された場合、エラーを出力する
 * @param { string | null } date 取得したい年月 yyyy-mm 形式
 * @param { number | null } id 取得したい家計簿データのID
 * @example <caption>特定の年月から情報を取得する場合</caption>sendDummyBudgetBook("2025-04")
 * @example <caption>特定のIDから情報を取得する場合</caption>sendDummyBudgetBook(null, 13)
 * @returns
 */
async function sendDummyBudgetBook(date?: string | null, id?: number | null) {
  if (date && id) {
    return {
      statusCode: 500,
      message: '入力値エラー',
      budgetbook_array: null,
    };
  }
  if (date) {
    switch (date) {
      case '2025-04':
        return {
          statusCode: 200,
          message: '成功しました',
          budgetbook_array: getMonthData(date),
        };
      case '2025-05':
        return {
          statusCode: 200,
          message: '成功しました',
          budgetbook_array: getMonthData(date),
        };

      case '2025-06':
        return {
          statusCode: 200,
          message: '成功しました',
          budgetbook_array: getMonthData(date),
        };

      default: //値を返さない
        return {
          statusCode: 200,
          message: '成功しました',
          budgetbook_array: null,
        };
    }
  }
  if (id) {
    const budgetdata = getIddata(id);
    if (budgetdata) {
      return {
        statusCode: 200,
        message: '成功しました',
        budgetbook_array: Array(budgetdata),
      };
    } else {
      return {
        statusCode: 409,
        message: '不正なリクエストです',
        budgetbook_array: null,
      };
    }
  }
  return {
    statusCode: 409,
    message: '不正なリクエストです',
    budgetbook_array: null,
  };
}

/**
 * 年月からデータを取得する関数
 * @param {string} month 取得したい年月
 * @returns { Array } 家計簿データ
 */
function getMonthData(month: string) {
  const date = new Date(month);
  date.setMonth(date.getMonth() + 1);
  date.setDate(0);
  const startDate = month + '-01';
  const endDate = `${date.getFullYear()}-${('00' + (date.getMonth() + 1)).slice(
    -2
  )}-${date.getDate()}`;
  const filterData = BudgetBookData.filter(
    (d) => startDate <= d.occurred_date && endDate >= d.occurred_date
  );
  /** ソート処理
   * レベル1 日付:昇順
   * レベル2 種別ID:昇順
   * レベル3 カテゴリID:昇順
   * レベル4 金額:降順
   */
  const result = filterData.sort((a, b) => {
    if (a.occurred_date < b.occurred_date)
      return (
        new Date(a.occurred_date).getTime() -
        new Date(b.occurred_date).getTime()
      );
    if (a.occurred_date > b.occurred_date)
      return (
        new Date(a.occurred_date).getTime() +
        new Date(b.occurred_date).getTime()
      );
    if (a.type_id < b.type_id) return a.type_id - b.type_id;
    if (a.type_id > b.type_id) return a.type_id + b.type_id;
    if (a.category_id < b.category_id) return a.category_id - b.category_id;
    if (a.category_id > b.category_id) return a.category_id + b.category_id;
    if (a.amount > b.amount) return a.amount + b.amount;
    if (a.amount < a.amount) return a.amount - b.amount;
    return (
      new Date(a.occurred_date).getTime() - new Date(b.occurred_date).getTime()
    );
  });
  return result;
}

/**
 * IDからデータを取得する関数
 * @param { number } id 取得したい家計簿データのid
 * @return { Array } 家計簿データ
 */
function getIddata(id: number) {
  const data = BudgetBookData.find((d) => d.id === id);
  return data;
}

export default sendDummyBudgetBook;
