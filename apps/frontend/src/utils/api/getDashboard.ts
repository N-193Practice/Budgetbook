import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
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
  const hostname = window.location.hostname;

  return await axios
    .post(
      `http://${hostname}:3000/api/dashboard/get`,
      {
        date: date,
      },
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' },
      }
    )
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
