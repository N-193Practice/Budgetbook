import {
  useEffect,
  useState,
  type JSX,
  type ReactEventHandler,
  type SetStateAction,
} from 'react';
import LinkButton from '../../../components/LinkButton';
import getCategoryColor from '../../../utils/getCategoryColorFunction';
import { type budgetbookType } from 'shared';
import { useEditBudgetbookContext } from '../../../hooks/useEditBudgetbookContext';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } budgetBookArrayType
 * @property { budgetbookType } data 家計簿データ
 * @property { boolean } enabled チェックフラグ
 * @property { ReactEventHandler } onClick onClickイベント
 */
type budgetBookDataProps = {
  data: budgetbookType;
  enabled: boolean;
  setEditPopup: React.Dispatch<SetStateAction<boolean>>;
  onClick?: ReactEventHandler;
  onEdit?: () => void;
};
/**
 * 家計簿データ表示コンポーネント
 * @param { Object } data 家計簿データ
 * @param { boolean } チェックボックスのチェックフラグ
 * @property { React.Dispatch<SetStateAction<boolean>> } setEditPopup ポップアップ表示フラグ
 * @param { ReactEventHandler } onClick onClickイベント
 * @returns 家計簿データ表示
 */

function BudgetbookListDetailItem({
  data,
  enabled,
  setEditPopup,
  onClick,
}: budgetBookDataProps): JSX.Element {
  const categoryColor = getCategoryColor(data.category_id);
  const [check, setCheck] = useState<boolean>(enabled);
  const { setEditData } = useEditBudgetbookContext();
  useEffect(() => {
    setCheck(enabled);
  }, [enabled]);
  const onEditHandler = (id: number = -1): void => {
    if (id === -1) {
      return;
    }
    setEditData(id);
    setEditPopup(true);
  };
  return (
    <li key={data.id} className="flex items-center grow">
      <input
        type="checkbox"
        className="w-[clamp(10px,4vw,30px)] sm:w-[clamp(10px,1.66vw,32px)] h-[clamp(10px,4vw,30px)] sm:h-[clamp(10px,1.66vw,32px)] shrink-0"
        name=""
        id=""
        checked={check}
        onClick={onClick}
        onChange={() => setCheck(!check)}
      />
      <div className="inline-flex items-center justify-between sm:justify-start border border-gray-dark rounded-2xl sm:rounded-full max-w-[clamp(240px,80vw,600px)] sm:max-w-[clamp(420px,63vw,1300px)] w-full ms-[clamp(12px,1.46vw,28px)] sm:ms-[clamp(10px,1.614vw,31px)] py-[clamp(8px,2.3vw,1.35vh)] sm:py-[clamp(0.35vh,0.572vw,0.8vh)] ps-[clamp(10px,4.133vw,31px)] sm:ps-[clamp(24px,3.72vw,59px)] pe-[clamp(8px,3.066vw,23px)] sm:pe-[clamp(16px,2.18vw,42px)] text-[clamp(6px,2.13vw,16px)] sm:text-[clamp(6px,1.0416vw,20px)]">
        <div className="grid grid-cols-[clamp(30px,17.3vw,130px)_1fr_1fr] max-w-[clamp(120px,56vw,420px)] sm:max-w-[100%] gap-y-[0.2em] sm:inline-flex items-center w-full">
          <div>{data.occurred_date.replace(/-/g, '/')}</div>
          <div className="flex items-center sm:ms-[clamp(18px,2.656vw,51px)]">
            <div
              style={{ backgroundColor: `${categoryColor}` }}
              className="w-[clamp(10px,2.666vw,20px)] sm:w-[clamp(8px,1.25vw,24px)] h-[clamp(10px,2.666vw,20px)] sm:h-[clamp(8px,1.25vw,24px)] rounded-full shrink-0"
            ></div>
            <span className="ms-[0.2em] sm:ms-[0.6em] w-[7.1em]">
              {data.category}
            </span>
          </div>
          <div className="text-right sm:w-[clamp(40px,6.25vw,120px)] sm:ms-[clamp(12px,2.4vw,46px)]">
            {data.amount.toLocaleString('ja-JP')}
            <span className="sm:ms-[0.3em]">円</span>
          </div>
          <div className="sm:ms-[clamp(30px,5.052vw,97px)] min-h-[1.5em] sm:min-h-[auto] w-[100%] sm:w-[16em] col-start-1 col-end-4">
            {data.comment}
          </div>
        </div>
        <div className="sm:ms-[clamp(24px,3.854vw,74px)] w-[clamp(30px,13.333vw,100px)] sm:w-[clamp(10px,4.84vw,93px)] shrink-0">
          <LinkButton bgcolor="bg-blue" onClick={() => onEditHandler(data.id)}>
            編集
          </LinkButton>
        </div>
      </div>
    </li>
  );
}
export default BudgetbookListDetailItem;
