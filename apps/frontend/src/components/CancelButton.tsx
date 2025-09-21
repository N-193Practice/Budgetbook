import type { JSX, ReactEventHandler } from "react";
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } CancelLabelProps
 * @property { ReactEventHandler } onClick onClickイベント
 * @property { string } textcolor 文字色
 * @property { string } bordercolor アウトラインの色
 * @property { string } children ボタンラベル
 */
type CancelLabelProps = {
  onClick?: ReactEventHandler;
  textcolor: string;
  bordercolor: string;
  children: string;
};
/**
 * キャンセルボタン 使い方
 * @returns {JSX.Element} キャンセルボタン
 * @param {string} textcolor 文字色 text-XXXXまで記載が必要
 * @param {string} bordercolor アウトラインの色 border-XXXXまで記載が必要
 * @param {string} children ボタンラベル
 */

function CancelButton({
  onClick,
  textcolor,
  bordercolor,
  children,
}: CancelLabelProps): JSX.Element {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`${textcolor} ${bordercolor} max-w-[clamp(50px,23.33vw,175px)] sm:max-w-[clamp(80px,9.114vw,175px)] w-full
outline text-[clamp(10px,2.666vw,20px)] sm:text-[clamp(10px,1.0416vw,20px)] font-semibold rounded-full cursor-pointer py-[0.6em] leading-none tracking-[0.15em]`}
    >
      {children}
    </button>
  );
}
export default CancelButton;
