/** TODO API疎通後削除 */
/**
 * SF-12の戻り値（ダミー用）
 * 引数なし
 * @returns
 */
export default async function sendDummyCategory() {
  return {
    statusCode: 200,
    message: "成功しました",
    income_category_list: [
      {
        category_id: 0,
        category: "給料",
      },
      {
        category_id: 1,
        category: "年金",
      },
      {
        category_id: 2,
        category: "おこづかい",
      },
      {
        category_id: 3,
        category: "副業",
      },
      {
        category_id: 4,
        category: "不動産所得",
      },
      {
        category_id: 5,
        category: "一時所得",
      },
      {
        category_id: 6,
        category: "その他",
      },
    ],

    expense_category_list: [
      {
        category_id: 7,
        category: "食費",
      },
      {
        category_id: 8,
        category: "日用品",
      },
      {
        category_id: 9,
        category: "光熱費・通信費",
      },
      {
        category_id: 10,
        category: "趣味",
      },
      {
        category_id: 11,
        category: "医療保険",
      },
      {
        category_id: 12,
        category: "交通費",
      },
      {
        category_id: 13,
        category: "住宅",
      },
      {
        category_id: 14,
        category: "その他",
      },
    ],
  };
}
