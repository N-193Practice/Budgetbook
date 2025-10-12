import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
import { API_CONFIG } from './config';

/**
 * AxiosをつかってBF-05(ユーザー編集)を呼び出す関数
 * @param {Object} userData - ユーザー編集データ
 * @param {string} userData.user_name - ユーザー名
 * @param {string} userData.email - メールアドレス
 * @param {string} userData.password - パスワード
 * @returns {{ statusCode: number | string; message: string; }} BF-05のレスポンスを返す
 * @example const prop = await handleEditUser({ user_name: 'test', email: 'test@example.com', password: 'password' });
 * if(prop.statusCode == 200){  }
 */
export default async function handleEditUser(userData: {
  user_name: string;
  email: string;
  password: string;
}): Promise<{
  statusCode: number | string;
  message: string;
}> {
  // JWTトークンを取得
  const token = localStorage.getItem('jwt_token');
  if (!token) {
    return { statusCode: 401, message: 'No token found' };
  }

  return await axios
    .patch(`${API_CONFIG.BASE_URL}/api/users/edit`, userData, {
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      timeout: API_CONFIG.TIMEOUT,
    })
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
