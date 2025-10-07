import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { API_CONFIG } from './config';

/**
 * AxiosをつかってBF-13(セッション確認)を呼び出す関数
 * @returns {{ statusCode: number | string; message: string }} BF-13のレスポンスを返す
 * @example const prop = await checkSession();
 * if(prop.statusCode == 200){  }
 */
export default async function checkSession(): Promise<{
  statusCode: number | string;
  message: string;
}> {
  const maxRetries = 2;
  let lastError: any;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await axios.post(
        `${API_CONFIG.BASE_URL}/api/auth/check`,
        /**
         * {},は入力値が無いことを意味する。
         * 省略した場合はBEはwithCredentialsなどの内容が入力値だと認識するため
         * セッションが無いと認識されステータスコード401を返してしまう
         */
        {},
        {
          withCredentials: true,
          headers: { 'Content-Type': 'application/json' },
          timeout: API_CONFIG.TIMEOUT,
        }
      );
      return response.data;
    } catch (error) {
      lastError = error;
      console.warn(`Session check attempt ${attempt} failed:`, error);
      
      // 最後の試行でない場合は少し待ってから再試行
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, 500 * attempt));
      }
    }
  }

  // すべての試行が失敗した場合
  return apiCatchResponse(lastError);
}
