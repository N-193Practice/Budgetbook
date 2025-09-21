import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';

/**
 * AxiosをつかってBF-11(家計簿情報削除)を呼び出す関数
 * @param {number} budgetbookIdArray 削除対象の家計簿ID配列
 * @returns {{ statusCode: number | string; message: string }} BF-11のレスポンスを返す
 */
export default async function handleDeleteBudgetbook(
  budgetbookIdArray: number[]
): Promise<{
  statusCode: number | string;
  message: string;
}> {
  const hostname = window.location.hostname;

  return await axios
    .delete(`http://${hostname}:3000/api/budgetbook/delete`, {
      withCredentials: true,
      headers: { 'Content-Type': 'application/json' },
      data: {
        budgetbook_id_array: budgetbookIdArray,
      },
    })
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
