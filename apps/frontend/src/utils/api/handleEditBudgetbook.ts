import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { type budgetbookType } from 'shared';

/**
 * AxiosをつかってBF-10(家計簿編集)を呼び出す関数
 * @param {number} id - 家計簿ID
 * @param {EditBudgetbookData} budgetbookData - 家計簿編集データ
 * @param {number} budgetbookData.type_id - 種別ID
 * @param {number} budgetbookData.category_id - カテゴリID
 * @param {number} budgetbookData.amount - 金額
 * @param {string | null} budgetbookData.comment - 備考
 * @param {string} budgetbookData.occurred_date - 日付
 * @returns {{ statusCode: number | string; message: string; }} BF-10のレスポンスを返す
 * @example const budgetbookId = 1;
 * const prop = await handleEditBudgetbook(budgetbookId, {
 *   type_id: 1,
 *   category_id: 1,
 *   amount: 1000,
 *   comment: '食費',
 *   occurred_date: '2024-01-01'
 * });
 * if(prop.statusCode == 200){  }
 */
export default async function handleEditBudgetbook(
  id: number,
  budgetbookData: budgetbookType
): Promise<{
  statusCode: number | string;
  message: string;
}> {
  const hostname = window.location.hostname;

  return await axios
    .patch(
      `http://${hostname}:3000/api/budgetbook/edit/${id}`,
      budgetbookData,
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' },
      }
    )
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
