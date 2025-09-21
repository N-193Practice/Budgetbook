import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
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
  return await axios
    .post(
      `https://budgetbook-backend.vercel.app/api/auth/login`,
      {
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
