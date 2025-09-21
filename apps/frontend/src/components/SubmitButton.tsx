import type { JSX, ReactEventHandler } from 'react';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } SubmitLabelProps
 * @property { ReactEventHandler } onClick onClickイベント
 * @property { boolean } disabled 活性非活性判定
 * @property { string } bgcolor ボタン背景色
 * @property { string } children ボタンラベル
 */
type SubmitLabelProps = {
  onClick?: ReactEventHandler;
  disabled: boolean;
  bgcolor: string;
  children: string;
};
/**
 * サブミットボタン 使い方
 * @returns {JSX.Element} サブミットボタン
 * @param { ReactEventHandler } onClick 任意項目 発火させたいonClickイベント関数
 * @param { boolean } disabled 活性・非活性判定
 * @param {string} bgcolor ボタン背景色 bg-XXXまで記載が必要
 * @param { string } children ボタンラベル
 */

function SubmitButton({
  onClick,
  disabled,
  bgcolor,
  children,
}: SubmitLabelProps): JSX.Element {
  return (
    <button
      onClick={onClick}
      type="submit"
      disabled={disabled}
      className={`text-white max-w-[clamp(50px,23.33vw,175px)] sm:max-w-[clamp(80px,9.114vw,175px)] w-full text-[clamp(10px,2.666vw,20px)] sm:text-[clamp(10px,1.0416vw,20px)] font-semibold rounded-full cursor-pointer py-[0.6em] leading-none tracking-[0.15em] ${
        disabled ? 'bg-gray-dark' : bgcolor
      }`}
    >
      {children}
    </button>
  );
}
export default SubmitButton;
