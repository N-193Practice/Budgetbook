import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { API_CONFIG } from './config';

/**
 * AxiosをつかってBF-02(ユーザーログアウト)を呼び出す関数
 * @returns {{ statusCode: number | string; message: string }} BF-02のレスポンスを返す
 * @example const prop = await handleLogout();
 * if(prop.statusCode == 200){  }
 */
export default async function handleLogout(): Promise<{
  statusCode: number | string;
  message: string;
}> {
  // JWTトークンを取得
  const token = localStorage.getItem('jwt_token');
  
  return await axios
    .post(
      `${API_CONFIG.BASE_URL}/api/auth/logout`,
      {},
      {
        headers: { 
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
        timeout: API_CONFIG.TIMEOUT,
      }
    )
    .then((res) => {
      // 成功時のみフロントエンド側をクリア
      if (res.data.statusCode === 200) {
        localStorage.removeItem('jwt_token');
      }
      return res.data;
    })
    .catch((error) => {
      // エラー時もローカルストレージをクリア
      localStorage.removeItem('jwt_token');
      return apiCatchResponse(error);
    });
}
