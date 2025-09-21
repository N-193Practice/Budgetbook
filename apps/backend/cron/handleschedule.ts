import { MESSAGES } from './utils/message';
import {
  registerDeletelog,
  findDeletelogbyPeriod,
  deleteDeletelogByPeriod,
} from './service/deletelogService';
import {
  findBudgetbookByPeriod,
  deleteBudgetbookByPeriod,
} from './service/budgetbookService';
import { getDateInJapanTime } from 'shared';
/**
 * 定期処理を実行する関数
 * コンソールとT-05に実行結果を表示と保存をする
 * @returns { Promise<void> } 何も返さない
 */
export async function handleschedule(): Promise<void> {
  try {
    /**
     * 削除期間の生成
     */
    const date = getDateInJapanTime();
    const [year, month] = date.toISOString().split('-').map(Number);
    const deletePeriod = new Date(year - 1, month, 1);
    const prosessStartMessage = `${
      deletePeriod.toISOString().split('T')[0]
    }以前の家計簿データ、${
      deletePeriod.toISOString().split('T')[0]
    }以前のログデータの定期削除処理を行います`;

    /**
     * 処理開始ログの出力とDBへ保存
     */
    console.info(prosessStartMessage);
    await registerDeletelog('info', prosessStartMessage);

    /**
     * 家計簿データ削除処理
     * 削除する件数を検索してから削除処理をする
     */
    const findBudgetbook = await findBudgetbookByPeriod(deletePeriod);
    const deleteBudgetbookResult = await deleteBudgetbookByPeriod(deletePeriod);
    if (deleteBudgetbookResult !== null) {
      console.error(MESSAGES.ERROR + deleteBudgetbookResult);
      await registerDeletelog('error', MESSAGES.ERROR + deleteBudgetbookResult);
      return;
    }
    if (findBudgetbook.length > 0) {
      const deleteBudgetbookSuccessMessage = `家計簿データ${findBudgetbook.length}件削除しました`;
      console.info(deleteBudgetbookSuccessMessage);
      await registerDeletelog('info', deleteBudgetbookSuccessMessage);
    } else {
      console.info(MESSAGES.BUDGETBOOK_NONE);
      await registerDeletelog('info', MESSAGES.BUDGETBOOK_NONE);
    }

    /**
     * ログデータ削除処理
     * 削除する件数を検索してから削除処理をする
     * 削除する件数が0件の場合はログにメッセージを出さず、DBにも保存しない
     */
    const findDeletelog = await findDeletelogbyPeriod(deletePeriod);
    const deleteDeletelogResult = await deleteDeletelogByPeriod(deletePeriod);
    if (deleteDeletelogResult !== null) {
      console.error(MESSAGES.ERROR + deleteDeletelogResult);
      await registerDeletelog('error', MESSAGES.ERROR + deleteDeletelogResult);
      return;
    }
    if (findDeletelog.length > 0) {
      const deleteDeletelogSuccessMessage = `ログデータ${findDeletelog.length}件削除しました`;
      console.info(deleteDeletelogSuccessMessage);
      await registerDeletelog('info', deleteDeletelogSuccessMessage);
    }
  } catch (err) {
    console.error(MESSAGES.ERROR + err);
    await registerDeletelog('error', MESSAGES.ERROR + err);
  } finally {
    console.info(MESSAGES.PROCESS_SUCCESS);
    await registerDeletelog('info', MESSAGES.PROCESS_SUCCESS);
  }
}
