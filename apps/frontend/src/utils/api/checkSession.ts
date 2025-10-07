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
      // JWTトークンを取得
      const token = localStorage.getItem('jwt_token');
      if (!token) {
        return { statusCode: 401, message: 'No token found' };
      }

      const response = await axios.post(
        `${API_CONFIG.BASE_URL}/api/auth/check`,
        {},
        {
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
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
