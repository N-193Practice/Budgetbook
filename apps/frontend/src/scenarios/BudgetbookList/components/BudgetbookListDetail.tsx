import { useState, useEffect, type JSX, type SetStateAction } from 'react';
import { type budgetbookType } from 'shared';
import BudgetbookListDetailItem from './BudgetbookListDetailItem';
import BudgetbookListDetailLabel from './BudgetbookListDetailLabel';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } budgetBookArrayType
 * @property { budgetbookType[] } data 家計簿データ
 * @property { React.Dispatch<SetStateAction<boolean>> } setPopupState ポップアップ表示フラグ
 * @property { React.Dispatch<SetStateAction<boolean>> } setEditPopup ポップアップ表示フラグ
 */
type budgetBookArrayType = {
  data: budgetbookType[];
  setPopupState: React.Dispatch<SetStateAction<boolean>>;
  setEditPopup: React.Dispatch<SetStateAction<boolean>>;
  setTargetIds: React.Dispatch<SetStateAction<number[]>>;
  targetIds: number[];
};

/**
 * 家計簿詳細リストコンポーネント
 * @param { Object } data 支出または収入の家計簿リストデータ
 * @param { React.Dispatch<SetStateAction<boolean>> } setPopupState ポップアップ表示フラグ
 * @returns { JSX } 家計簿詳細リスト
 */
function BudgetbookListDetail({
  data,
  setPopupState,
  setEditPopup,
  setTargetIds,
  targetIds,
  selectedMonth,
}: budgetBookArrayType & {
  selectedMonth: string;
}): JSX.Element {
  const [deletebuttonDisabled, SetDeletebuttonDisabled] =
    useState<boolean>(true);
  const [bulkCheck, setBulkCheck] = useState<boolean>(false);

  useEffect(() => {
    setTargetIds([]);
    setBulkCheck(false);
    SetDeletebuttonDisabled(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMonth]);

  /** 一括チェックボックスのチェックと削除ボタンの活性非活性の管理 */
  useEffect(() => {
    if (targetIds.length > 0) {
      SetDeletebuttonDisabled(false);
      setBulkCheck(true);
    } else {
      SetDeletebuttonDisabled(true);
      setBulkCheck(false);
    }
  }, [targetIds]);

  /**
   * 個別の家計簿データのチェックボックスから選択するしないの情報を入れる関数
   * @param { number } id 各レコードの家計簿ID
   * @returns {void} なにも返さない
   */
  const toggleTargetId = (id: number, check: boolean): void => {
    if (check) {
      setTargetIds([...targetIds, id]);
    } else {
      setTargetIds(targetIds.filter((t) => t !== id));
    }
  };
  /**
   * 一括チェックボックスクリックから全選択、全解除をする関数
   * @param { boolean } check 一括チェックボックスのチェック状態
   * @return {void} 何も返さない
   */
  const toggleBulkCheck = (check: boolean): void => {
    setBulkCheck(check);
    if (check) {
      const deleteId = data.map((d) => (d.id ? d.id : -1));
      setTargetIds(deleteId);
    } else {
      setTargetIds([]);
    }
  };
  /**
   * 個別の家計簿データが選択されているか確認する関数
   * 主に一括チェックボックスの操作後に影響する
   * @param { number } id 個別の家計簿ID
   * @return { boolean } チェック状態を返す
   */
  const checkEnabled = (id: number): boolean => {
    const findId = targetIds.find((t) => t == id);
    if (findId) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <div className="w-full max-w-[clamp(240px,90.66vw,680px)] sm:max-w-[clamp(540px,72vw,1400px)] mx-auto grid grid-rows-[auto_1fr] overflow-hidden">
      <BudgetbookListDetailLabel
        onChange={(e) =>
          toggleBulkCheck((e.target as HTMLInputElement).checked)
        }
        onClick={() => setPopupState(true)}
        deletebuttonDisabled={deletebuttonDisabled}
        bulkCheck={bulkCheck}
      />
      <div className="overflow-y-auto">
        {data.length > 0 ? (
          <ul className="font-family flex flex-col gap-y-[clamp(4px,1.333vw,10px)] sm:gap-y-[clamp(3px,0.885vw,17px)]">
            {data.map((d) => {
              return (
                <BudgetbookListDetailItem
                  key={d.id}
                  data={d}
                  enabled={checkEnabled(d.id ? d.id : -1)}
                  setEditPopup={setEditPopup}
                  onClick={(e) =>
                    toggleTargetId(
                      d.id ? d.id : -1,
                      (e.target as HTMLInputElement).checked
                    )
                  }
                />
              );
            })}
          </ul>
        ) : (
          <div className="flex items-center justify-center h-full">
            <span>表示するデータがありません</span>
          </div>
        )}
      </div>
    </div>
  );
}
export default BudgetbookListDetail;
