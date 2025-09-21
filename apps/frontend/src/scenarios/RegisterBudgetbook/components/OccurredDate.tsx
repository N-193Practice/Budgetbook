import { type JSX } from 'react';
import { useMonthSelector } from '../../../hooks/useMonthSelector';
import { getDateInJapanTime } from 'shared';
/**
* typeについて
* @typedef { Object } TypeProp
* @property { number } type 種別ID
* @property { string } keyprop 親コンポーネントでmap関数で使っているkeyの値
* @property { React.Dispatch<React.SetStateAction<boolean>> } setOccurredDateCheck useStateの第二引数


*/
type TypeProp = {
  type: number;
  keyprop: string;
  setOccurredDateCheck: React.Dispatch<React.SetStateAction<boolean>>;
};
/**
 * 初期値を生成する
 */
const date = getDateInJapanTime();
const dateValute = date.toISOString().split('T');

/**
 * 日付入力フォーム
 * @param { number } type 種別ID
 * @param { string } keyprop 親コンポーネントでmap関数で使っているkeyの値
 * @param { React.Dispatch<React.SetStateAction<boolean>> } setOccurredDateCheck useStateの第二引数
 * @returns { JSX.Element } 日付入力フォーム
 */
function OccurredDate({
  type,
  keyprop,
  setOccurredDateCheck,
}: TypeProp): JSX.Element {
  const { validRange } = useMonthSelector();
  /**
   * 入力された日付に値があるか確認する関数
   * ステートに真偽値を渡す
   * @param { string } value input要素のe.target.valueの値
   * @returns { void } 何も返さない
   */
  const validationCheckHandler = (value: string): void => {
    if (value) {
      setOccurredDateCheck(false);
    } else {
      setOccurredDateCheck(true);
    }
  };

  return (
    <div className="sm:ms-[clamp(10px,1.77vw,34px)] col-[2/3] row-[1/2] sm:flex sm:items-center">
      <input
        className={`border ${
          type == 0 ? 'border-blue' : 'border-red'
        } px-[0.3em] py-[0.3em] sm:py-0 sm:px-[clamp(3px,0.57vw,11px)] sm:h-[clamp(1vh,2.083vw,3.7vh)] text-[clamp(14px,2.13vw,16px)] sm:text-[clamp(8px,1.041vw,20px)] w-full sm:w-[clamp(60px,10.4167vw,200px)]`}
        type="date"
        defaultValue={dateValute[0]}
        min={validRange.start}
        max={validRange.end}
        required
        name={`${keyprop}_date`}
        onChange={(e) => validationCheckHandler(e.target.value)}
      />
    </div>
  );
}

export default OccurredDate;
