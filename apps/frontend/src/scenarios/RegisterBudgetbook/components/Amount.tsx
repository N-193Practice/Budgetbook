import { useState, type JSX } from 'react';
import { validateAmount } from '../../../utils/validation';
/**
 * typeについて
 * @typedef { Object } AmountProp
 * @property { number } type 種別ID
 * @property { string } keyprop 親コンポーネントでmap関数で使っているkeyの値
 * @property { React.Dispatch<React.SetStateAction<boolean>> } setAmountCheck useStateの第二引数
 */
type AmountProp = {
  type: number;
  keyprop: string;
  setAmountCheck: React.Dispatch<React.SetStateAction<boolean>>;
};

/**
 * 金額入力フォーム
 * @param { number } type 種別ID
 * @param { string } keyprop 親コンポーネントでmap関数で使っているkeyの値
 * @param { React.Dispatch<React.SetStateAction<boolean>> } setAmountCheck useStateの第二引数
 * @returns { JSX.Element } 金額入力フォーム
 */

function Amount({ type, keyprop, setAmountCheck }: AmountProp): JSX.Element {
  const [errorMessage, setErrorMessage] = useState<string>('');
  /**
   * 入力された金額のバリデーションチェックをする関数
   * ステートに真偽値やエラーメッセージを渡す
   * @param { string } value input要素のe.target.valueの値
   * @returns { void } 何も返さない
   */
  const validationCheckHandler = (value: string): void => {
    const message = validateAmount(value);
    if (message == '') {
      setAmountCheck(false);
    } else {
      setAmountCheck(true);
    }
    setErrorMessage(message);
  };

  return (
    <div className="col-[2/3] row-[2/3] relative sm:ms-[clamp(6px,0.93vw,18px)]">
      <div className="sm:flex sm:items-center">
        <input
          className={`border ${
            type == 0 ? 'border-blue' : 'border-red'
          } px-[0.3em] py-[0.3em] sm:py-0 sm:px-[clamp(3px,0.57vw,11px)] sm:h-[clamp(1vh,2.083vw,3.7vh)] text-[clamp(14px,2.13vw,16px)] sm:text-[clamp(8px,1.041vw,20px)] w-full sm:w-[clamp(60px,10.4167vw,200px)]`}
          type="number"
          step="1"
          min="0"
          max="9999999"
          placeholder="金額"
          name={`${keyprop}_amount`}
          required
          onBlur={(e) => {
            validationCheckHandler(e.target.value);
          }}
        />
        <span className="hidden sm:inline-block sm:ms-[clamp(4px,0.521vw,10px)] sm:text-[clamp(8px,1.041vw,20px)]">
          円
        </span>
      </div>
      <span className="text-red absolute left-0 bottom-[-1.5em] text-[clamp(5px,1.33vw,10px)] sm:text-[clamp(4px,0.521vw,10px)]">
        {errorMessage}
      </span>
    </div>
  );
}

export default Amount;
