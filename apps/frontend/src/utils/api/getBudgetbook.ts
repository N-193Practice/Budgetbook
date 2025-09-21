import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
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
  const hostname = window.location.hostname;
  return await axios
    .post(`http://${hostname}:3000/api/budgetbook/get`, getBudgetbook, {
      withCredentials: true,
      headers: { 'Content-Type': 'application/json' },
    })
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
