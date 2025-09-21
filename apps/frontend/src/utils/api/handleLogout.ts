import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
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
  const hostname = window.location.hostname;

  return await axios
    .post(
      `http://${hostname}:3000/api/auth/logout`,
      /**
       * {},は入力値が無いことを意味する。
       * 省略した場合はBEはwithCredentialsなどの内容が入力値だと認識するため
       * セッションの破棄が行われずステータスコード200を返してしまう
       */
      {},
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' },
      }
    )
    // .then((res) => res.data)
    // .catch((error) => apiCatchResponse(error));
    .then((res) => {
      // 成功時のみフロントエンド側をクリア
      if (res.data.statusCode === 200) {
        localStorage.clear();
      }
      return res.data;
    })
    .catch((error) => {
      return apiCatchResponse(error);
    });
}
