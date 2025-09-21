import type { JSX, ReactEventHandler } from 'react';
import { Link } from 'react-router';
import Createbutton from './Createbutton';
import Deletebutton from './Deletebutton';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } BudgetbookListDetailLabelProp
 * @property { ReactEventHandler } onChange onChangeイベント
 * @property { ReactEventHandler } onClick onClickイベント
 * @property { boolean } bulkCheck 一括チェックボックスのチェックフラグ
 * @property { boolean } deletebuttonDisabled 削除ボタン活性・非活性フラグ
 */
type BudgetbookListDetailLabelProp = {
  deletebuttonDisabled: boolean;
  bulkCheck: boolean;
  onChange?: ReactEventHandler;
  onClick?: ReactEventHandler;
};
/**
 * 家計簿詳細リストラベルコンポーネント
 * @param { boolean } deletebuttonDisabled 削除ボタン活性・非活性フラグ
 * @param { boolean } bulkCheck 一括チェックボックスのチェックフラグ
 * @param { ReactEventHandler } onChange onChangeイベント
 * @param { ReactEventHandler } onClick onClickイベント
 * @returns {JSX.Element} 家計簿詳細リストラベル
 */
function BudgetbookListDetailLabel({
  deletebuttonDisabled,
  bulkCheck,
  onChange,
  onClick,
}: BudgetbookListDetailLabelProp): JSX.Element {
  return (
    <div className="mb-[clamp(6px,4.266vw,2.39vh)] sm:mb-[clamp(6px,1.093vw,1.852vh)] flex items-center row-[1/2]">
      <input
        type="checkbox"
        className="w-[clamp(10px,4vw,30px)] sm:w-[clamp(10px,1.66vw,32px)] h-[clamp(10px,4vw,30px)] sm:h-[clamp(10px,1.66vw,32px)] shrink-0"
        name=""
        id=""
        checked={bulkCheck}
        onChange={onChange}
      />
      <div className="inline-flex justify-end sm:justify-between w-full font-family leading-none sm:max-w-[clamp(420px,63.54vw,1220px)] font-semibold">
        <div className="text-[clamp(10px,1.25vw,24px)] hidden sm:flex items-center">
          <span className="sm:ms-[clamp(30px,4.583vw,88px)]">日付</span>
          <span className="sm:ms-[clamp(36px,5.885vw,113px)]">カテゴリ</span>
          <span className="sm:ms-[clamp(38px,6.771vw,130px)]">金額</span>
          <span className="sm:ms-[clamp(40px,8.33vw,160px)]">備考</span>
        </div>
        <div className="inline-flex gap-x-[clamp(2px,1.333vw,10px)] sm:gap-x-[clamp(6px,0.885vw,17px)]">
          <div>
            <Link to="/register-budgetbook">
              <Createbutton />
            </Link>
          </div>
          <div>
            <Deletebutton disabled={deletebuttonDisabled} onClick={onClick} />
          </div>
        </div>
      </div>
    </div>
  );
}
export default BudgetbookListDetailLabel;
