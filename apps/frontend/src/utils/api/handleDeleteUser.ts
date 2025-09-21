import axios from 'axios';
import { apiCatchResponse } from '../apiCatchResponse';
/**
 * AxiosをつかってBF-06(ユーザー退会)を呼び出す関数
 * @returns {{ statusCode: number | string; message: string }} BF-02のレスポンスを返す
 * @example const prop = await handleDeleteUser();
 * if(prop.statusCode == 200){  }
 */
export default async function handleDeleteUser(): Promise<{
  statusCode: number | string;
  message: string;
}> {
  const hostname = window.location.hostname;

  return await axios
    .delete(
      `http://${hostname}:3000/api/users/delete`,
      /**
       * deleteメソッドの引数はURLとConfigのみのためpostメソッドのように空の入力値が不要
       */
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
    .catch((error) => apiCatchResponse(error));
}
