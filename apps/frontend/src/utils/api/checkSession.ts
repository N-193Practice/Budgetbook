import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';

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
  const hostname = window.location.hostname;

  return await axios
    .post(
      `http://${hostname}:3000/api/auth/check`,
      /**
       * {},は入力値が無いことを意味する。
       * 省略した場合はBEはwithCredentialsなどの内容が入力値だと認識するため
       * セッションが無いと認識されステータスコード401を返してしまう
       */
      {},
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' },
      }
    )
    .then((res) => res.data)
    .catch((error) => apiCatchResponse(error));
}
