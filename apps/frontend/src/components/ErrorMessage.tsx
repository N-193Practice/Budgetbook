import type { JSX } from "react";
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } ErrorMessageLabelProps
 * @property { string } children 表示させたい文字列
 */
type ErrorMessageLabelProps = {
  children: string;
};
/**
 * エラーメッセージ
 * @returns {JSX.Element} エラーメッセージ
 * @param {string} children 表示させたい文字列
 */
function ErrorMessage({ children }: ErrorMessageLabelProps): JSX.Element {
  return (
    <h2 className="text-center font-semibold font-family text-red text-[clamp(9px,2.5vw,18px)] sm:text-[clamp(9px,0.9375vw,18px)]">
      {children}
    </h2>
  );
}
export default ErrorMessage;
