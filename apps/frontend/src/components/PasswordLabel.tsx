import type { JSX } from "react";
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } PasswordLabelProps
 * @property { string } propsFor label要素のfor
 */
type PasswordLabelProps = {
  propsFor: string;
};
/**
 * パスワードフォームのラベル 使い方
 * @returns {JSX.Element} パスワードフォーム
 * @param {string} propsFor label要素のfor
 */
function PasswordLabel({ propsFor }: PasswordLabelProps): JSX.Element {
  return (
    <label
      htmlFor={propsFor}
      className="text-[clamp(8px,2.133vw,16px)] sm:text-[clamp(8px,0.833vw,16px)]"
    >
      パスワード
    </label>
  );
}
export default PasswordLabel;
