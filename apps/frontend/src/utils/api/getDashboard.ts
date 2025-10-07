import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { API_CONFIG } from './config';
import type {
  CategoryArrays,
  DailySummary,
  MonthlySummary,
} from 'shared';

/**
 * AxiosをつかってBF-07(ダッシュボード情報取得)を呼び出す関数
 * @param {string} date 取得する日付 yyyy-mm形式
 * @returns {{ statusCode: number | string; message: string; category_arrays: CategoryArrays; daily_summary_array: DailySummary[] | null; monthly_summary: MonthlySummary | null; }} ダッシュボード情報を返す
 * @example const prop = await getDashboard('2024-01');
 * if(prop.statusCode == 200){  }
 */
export default async function getDashboard(date: string): Promise<{
  statusCode: number | string;
  message: string;
  category_arrays: CategoryArrays;
  daily_summary_array: DailySummary[] | null;
  monthly_summary: MonthlySummary | null;
}> {
  // JWTトークンを取得
  const token = localStorage.getItem('jwt_token');
  if (!token) {
    return { 
      statusCode: 401, 
      message: 'No token found', 
      category_arrays: { income_category_total_array: [], expense_category_total_array: [] },
      daily_summary_array: null,
      monthly_summary: null
    };
  }

  return await axios
    .post(
      `${API_CONFIG.BASE_URL}/api/dashboard/get`,
      {
        date: date,
      },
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
