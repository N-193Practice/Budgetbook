import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
/**
 * AxiosをつかってBF-03(ユーザー登録)を呼び出す関数
 * @param { string } user_name ユーザー名
 * @param { string } email メールアドレス
 * @param { string } password パスワード
 * @returns {{ statusCode: number | string; message: string }} BF-03のレスポンスを返す
 * @example const prop = await handleRegisterUser(use_name,email,password);
 * if(prop.statusCode == 200){  }
 */
export default async function handleRegisterUser(
  user_name: string,
  email: string,
  password: string
): Promise<{ statusCode: number | string; message: string }> {
  const hostname = window.location.hostname;

  return await axios
    .post(
      `http://${hostname}:3000/api/auth/register`,
      {
        user_name: user_name,
        email: email,
        password: password,
      },
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' },
      }
    )
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
