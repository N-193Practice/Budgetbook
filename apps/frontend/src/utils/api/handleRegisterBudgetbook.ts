import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { API_CONFIG } from './config';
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
  // JWTトークンを取得
  const token = localStorage.getItem('jwt_token');
  if (!token) {
    return { statusCode: 401, message: 'No token found' };
  }

  return await axios
    .post(
      `${API_CONFIG.BASE_URL}/api/budgetbook/register`,
      { budgetbook_array: budgetbook_array },
      {
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        timeout: API_CONFIG.TIMEOUT,
      }
    )
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
