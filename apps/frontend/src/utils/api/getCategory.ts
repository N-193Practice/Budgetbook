import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { API_CONFIG } from './config';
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
  // JWTトークンを取得
  const token = localStorage.getItem('jwt_token');
  if (!token) {
    return { 
      statusCode: 401, 
      message: 'No token found', 
      income_category_list: [], 
      expense_category_list: [] 
    };
  }

  return await axios
    .get(`${API_CONFIG.BASE_URL}/api/category/get`, {
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      timeout: API_CONFIG.TIMEOUT,
    })
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
