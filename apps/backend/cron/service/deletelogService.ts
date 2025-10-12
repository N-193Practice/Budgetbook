import prisma from '../../src/config/prisma';
/**
 * 定期削除ログテーブルにログを保存する関数
 * @param { 'info' | 'error' } status 状態
 * @param { string } message メッセージ
 * @returns { Promise<void> } nullまたはエラーを返す
 */
export const registerDeletelog = async (
  status: 'info' | 'error',
  message: string
): Promise<void> => {
  await prisma.deleteLog.create({
    data: {
      status: String(status),
      message: message,
    },
  });
};

/**
 * 削除日をもとに登録日時が削除日以前のログデータを検索する関数
 * @param { string | Date } period 削除日
 * @returns {Promise<{id: number;created_at: Date;}[]>} 削除対象のログデータのidと登録日時の配列を返す
 */
export const findDeletelogbyPeriod = async (
  period: string | Date
): Promise<{ id: number; created_at: Date }[]> => {
  return await prisma.deleteLog.findMany({
    where: {
      created_at: { lt: period },
    },
    select: {
      id: true,
      created_at: true,
    },
  });
};
/**
 * 削除日をもとに登録日時が削除日以前のログデータを一括削除する関数
 * @param { string | Date }period 削除日
 * @returns { Promise< { count: number } | null > } 削除件数またはnullを返す
 */
export const deleteDeletelogByPeriod = async (
  period: string | Date
): Promise<{ count: number } | null> => {
  try {
    const result = await prisma.deleteLog.deleteMany({
      where: {
        created_at: { lt: period },
      },
    });
    return result;
  } catch (err) {
    console.error('ログ削除処理エラー:', err);
    throw err;
  }
};
