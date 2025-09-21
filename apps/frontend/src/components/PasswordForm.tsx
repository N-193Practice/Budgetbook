import type { JSX, FocusEventHandler, ChangeEventHandler } from 'react';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef {Object} MailAddressFormProps
 * @property {FocusEventHandler} onBlur onBlurイベント
 * @property { ChangeEventHandler } onChange onChangeイベント
 * @property { string } propsId input要素のid
 * @property { string } propsValue input要素のdefultValue
 */
type PasswordFormProps = {
  onBlur: FocusEventHandler<HTMLInputElement>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  propsId: string;
  propsValue?: string;
};
/**
 * パスワード入力フォーム 使い方
 * @returns {JSX.Element} パスワードフォーム
 * @param { FocusEventHandler } onBlur 発火させたいonBlurイベント関数
 * @param { ChangeEventHandler } onChange 任意項目 発火させたいonBlurイベント関数
 * @param { string } propsId input要素で指定するidの値
 * @param { string } propsValue 任意項目 input要素で指定するdefaultValueの値
 */
function PasswordForm({
  onBlur,
  onChange,
  propsId,
  propsValue,
}: PasswordFormProps): JSX.Element {
  return (
    <input
      required
      onBlur={onBlur}
      onChange={onChange}
      type="password"
      id={propsId}
      name="password"
      defaultValue={propsValue ? propsValue : ''}
      className="bg-category-gray p-[1%] sm:p-[2.6%] w-full"
    ></input>
  );
}
export default PasswordForm;
