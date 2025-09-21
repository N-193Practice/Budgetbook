/**
 * apps/frontend/src/utils/api/XXXXX.tsのcatch処理をする関数
 * @param { any } error catchのerror
 * @returns {{statusCode:number,message:string}} { statuscode,message }の形式でエラーの内容を返す
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function apiCatchResponse(error: any): {
  statusCode: number;
  message: string;
} {
  if (!error.response) {
    return { statusCode: 500, message: error.message };
  }
  if (
    typeof error.response.data.statusCode !== 'number' &&
    typeof error.response.data.message !== 'string'
  ) {
    return {
      statusCode: error.response.status,
      message: error.response.statusText,
    };
  }
  return error.response.data;
}
