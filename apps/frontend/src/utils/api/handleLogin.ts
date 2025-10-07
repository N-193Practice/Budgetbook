import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { API_CONFIG } from './config';
/**
 * AxiosをつかってBF-01(ユーザーログイン)を呼び出す関数
 * @param { string } email メールアドレス
 * @param { string } password パスワード
 * @returns {{ statusCode: number | string; message: string }} BF-01のレスポンスを返す
 * @example const prop = await handleLogin(email,password);
 * if(prop.statusCode == 200){  }
 */
export default async function handleLogin(
  email: string,
  password: string
): Promise<{ statusCode: number | string; message: string }> {
  const maxRetries = 3;
  let lastError: any;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await axios.post(
        `${API_CONFIG.BASE_URL}/api/auth/login`,
        {
          email: email,
          password: password,
        },
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: API_CONFIG.TIMEOUT,
        }
      );
      
      // JWTトークンをローカルストレージに保存
      if (response.data.token) {
        localStorage.setItem('jwt_token', response.data.token);
      }
      
      return response.data;
    } catch (error) {
      lastError = error;
      console.warn(`Login attempt ${attempt} failed:`, error);
      
      // 最後の試行でない場合は少し待ってから再試行
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  // すべての試行が失敗した場合
  return apiCatchResponse(lastError);
}
