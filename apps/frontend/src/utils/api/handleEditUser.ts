import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';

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
  const hostname = window.location.hostname;

  return await axios
    .patch(`http://${hostname}:3000/api/users/edit`, userData, {
      withCredentials: true,
      headers: { 'Content-Type': 'application/json' },
    })
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
