import type { JSX } from "react";
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } MailAddressLabelProps
 * @property { string } propsFor label要素のfor
 */
type MailAddressLabelProps = {
  propsFor: string;
};
/**
 * メールアドレスフォームのラベル 使い方
 * @returns {JSX.Element} メールアドレスフォームラベル
 * @param {string} propsFor label要素のfor
 *
 */
function MailAddressLabel({ propsFor }: MailAddressLabelProps): JSX.Element {
  return (
    <label
      htmlFor={propsFor}
      className="text-[clamp(8px,2.133vw,16px)] sm:text-[clamp(8px,0.833vw,16px)]"
    >
      メールアドレス
    </label>
  );
}
export default MailAddressLabel;
