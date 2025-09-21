import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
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
  const hostname = window.location.hostname;

  return await axios
    .get(`http://${hostname}:3000/api/users/get`, {
      withCredentials: true,
      headers: { 'Content-Type': 'application/json' },
    })
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
