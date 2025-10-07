import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { API_CONFIG } from './config';

/**
 * AxiosをつかってBF-04(ユーザー情報取得)を呼び出す関数
 * @returns {{ statusCode: number | string; message: string; user: { user_name: string; mail: string; password: string } | null }} BF-04のレスポンスを返す
 * @example const prop = await getUser();
 * if(prop.statusCode == 200){  }
 */
export default async function getUser(): Promise<{
  statusCode: number | string;
  message: string;
  user: {
    user_name: string;
    mail: string;
    password: string;
  } | null;
}> {
  // JWTトークンを取得
  const token = localStorage.getItem('jwt_token');
  if (!token) {
    return { statusCode: 401, message: 'No token found', user: null };
  }

  return await axios
    .get(`${API_CONFIG.BASE_URL}/api/users/get`, {
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      timeout: API_CONFIG.TIMEOUT,
    })
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
