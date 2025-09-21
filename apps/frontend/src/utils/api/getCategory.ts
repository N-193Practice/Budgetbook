import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import type { CategoryData } from 'shared';

/**
 * AxiosをつかってBF-12(カテゴリ情報取得)を呼び出す関数
 * @returns {{ statusCode: number | string; message: string; income_category_list: CategoryData[]; expense_category_list: CategoryData[] }} BF-12のレスポンスを返す
 * @example const prop = await getCategory();
 * if(prop.statusCode == 200){  }
 */
export default async function getCategory(): Promise<{
  statusCode: number | string;
  message: string;
  income_category_list: CategoryData[];
  expense_category_list: CategoryData[];
}> {
  const hostname = window.location.hostname;

  return await axios
    .get(`http://${hostname}:3000/api/category/get`, {
      withCredentials: true,
      headers: { 'Content-Type': 'application/json' },
    })
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
