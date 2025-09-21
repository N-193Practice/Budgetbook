import type { JSX, ReactEventHandler } from 'react';
import Trush from '../../../assets/Trush.svg';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } DeletebuttonProp
 * @property { ReactEventHandler } onClick onClickイベント
 * @property { boolean } disabled 活性・非活性
 */
type DeletebuttonProp = {
  disabled: boolean;
  onClick?: ReactEventHandler;
};
/**
 * 削除ボタンコンポーネント
 * @param { boolean } disabled 活性・非活性
 * @param { ReactEventHandler } onClick onClickイベント
 * @returns { JSX.Element } 削除ボタン
 */
function Deletebutton({ disabled, onClick }: DeletebuttonProp): JSX.Element {
  return (
    <button
      className={`flex items-center max-w-[clamp(40px,14.66vw,110px)] sm:max-w-[clamp(40px,5.73vw,110px)] w-full rounded-full text-white text-[clamp(6px,2.133vw,16px)] sm:text-[clamp(6px,0.833vw,16px)] px-[clamp(6px,3.06vw,23px)] sm:px-[clamp(6px,1.12vw,23px)] py-[clamp(2px,1.466vw,11px)] sm:py-[clamp(2px,0.52vw,10px)] cursor-pointer ${
        disabled ? 'bg-category-gray' : 'bg-red'
      }`}
      disabled={disabled}
      onClick={onClick}
    >
      <img
        src={Trush}
        alt="削除"
        aria-hidden="true"
        width="18"
        height="20"
        className="w-[clamp(4px,2.4vw,18px)] sm:w-[clamp(4px,0.937vw,18px)]"
      />
      <span className="ms-[clamp(2px,1.066vw,8px)] sm:ms-[clamp(2px,0.52vw,10px)]">
        削除
      </span>
    </button>
  );
}
export default Deletebutton;
