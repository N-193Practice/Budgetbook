import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { type budgetbookType } from 'shared';
/**
 * AxiosをつかってBF-09(家計簿一括登録)を呼び出す関数
 * @param { budgetbooktype[] } budgetbook_array 家計簿リスト
 * @returns {{ statusCode: number | string; message: string }} BF-13のレスポンスを返す
 * @example const budgetbook_array = [{
 *  type_id: number,
 *  category_id: number,
 *  amount: number,
 *  comment: string | null,
 *  occurred_date: string,
 *  }]
 * const prop = await handleRegisterBudgetbook(budgetbook_array);
 */
export default async function handleRegisterBudgetbook(
  budgetbook_array: budgetbookType[]
): Promise<{
  statusCode: number | string;
  message: string;
}> {
  return await axios
    .post(
      `https://budgetbook-backend.vercel.app/api/budgetbook/register`,
      { budgetbook_array: budgetbook_array },
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' },
      }
    )
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
