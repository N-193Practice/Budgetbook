import type { JSX, ReactEventHandler } from "react";
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } LinkLabelProps
 * @property { ReactEventHandler } onClick onClickイベント
 * @property { string } bgcolor 背景色
 * @property { string } children ボタンラベル
 */
type LinkLabelProps = {
  onClick?: ReactEventHandler;
  bgcolor: string;
  children: string;
};
/**
 * リンクボタン 使い方
 * @returns {JSX.Element} リンクボタン
 * @param {string} bgcolor 背景色 bg-XXXXまで記載が必要
 * @param {string} children ボタンラベル
 */

function LinkButton({
  onClick,
  bgcolor,
  children,
}: LinkLabelProps): JSX.Element {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`${bgcolor} text-white max-w-[clamp(50px,23.33vw,175px)] sm:max-w-[clamp(80px,9.114vw,175px)] w-full
outline text-[clamp(10px,2.666vw,20px)] sm:text-[clamp(10px,1.0416vw,20px)] font-semibold rounded-full cursor-pointer py-[0.6em] leading-none tracking-[0.15em]`}
    >
      {children}
    </button>
  );
}
export default LinkButton;
