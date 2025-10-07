import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { API_CONFIG } from './config';
import { type budgetbookType } from 'shared';

/**
 * AxiosをつかってBF-08(家計簿情報取得)を呼び出す関数
 * @param {Object} getBudgetbook 家計簿データ
 * @param {string} getBudgetbook.date 対象年月
 * @param {number} getBudgetbook.id 対象家計簿ID
 * @returns {{ statusCode: number | string; message: string; budgetbook_array:budgetbookType[] }} BF-08のレスポンスを返す
 * @example const prop = await getBudgetbook({date:"2025-04"});
 * @example const prop = await getBudgetbook({id:54});
 */
export default async function getBudgetbook(getBudgetbook: {
  date?: string | undefined;
  id?: number | undefined;
}): Promise<{
  statusCode: number | string;
  message: string;
  budgetbook_array: budgetbookType[];
}> {
  // JWTトークンを取得
  const token = localStorage.getItem('jwt_token');
  if (!token) {
    return { 
      statusCode: 401, 
      message: 'No token found', 
      budgetbook_array: [] 
    };
  }

  return await axios
    .post(`${API_CONFIG.BASE_URL}/api/budgetbook/get`, getBudgetbook, {
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      timeout: API_CONFIG.TIMEOUT,
    })
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
