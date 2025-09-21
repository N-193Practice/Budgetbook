import type { JSX } from 'react';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } FormErrorMessageLabelProps
 * @property { string } children 表示させたい文字列
 */
type FormErrorMessageLabelProps = {
  children: string;
};
/**
 * フォームエラーメッセージ 使い方
 * @returns {JSX.Element} フォーム下部に表示させるエラーメッセージ
 * @param {string} children 表示させたい文字列
 */

function FormErrorMessage({
  children,
}: FormErrorMessageLabelProps): JSX.Element {
  return (
    <span className="text-[clamp(9px,1.333vw,10px)] sm:text-[clamp(9px,0.729vw,14px)] text-red">
      {children ? children : ''}
    </span>
  );
}
export default FormErrorMessage;
