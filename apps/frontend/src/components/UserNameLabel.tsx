import type { JSX } from "react";
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } UserNameLabelProps
 * @property { string } propsFor label要素のfor
 */
type UserNameLabelProps = {
  propsFor: string;
};
/**
 * ユーザー名フォームのラベル 使い方
 * @returns {JSX.Element} ユーザー名フォームラベル
 * @param {string} propsFor label要素のfor
 */
function UserNameLabel({ propsFor }: UserNameLabelProps): JSX.Element {
  return (
    <label
      htmlFor={propsFor}
      className="text-[clamp(8px,2.133vw,16px)] sm:text-[clamp(8px,0.833vw,16px)]"
    >
      ユーザー名
    </label>
  );
}
export default UserNameLabel;
