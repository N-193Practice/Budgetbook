import type { JSX, FocusEventHandler, ChangeEventHandler } from 'react';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef {Object} UserNameFormProps
 * @property {FocusEventHandler} onBlur onBlurイベント
 * @property { ChangeEventHandler } onChange onChangeイベント
 * @property { string } propsId input要素のid
 * @property { string } propsValue input要素のdefultValue
 */
type UserNameFormProps = {
  onBlur: FocusEventHandler<HTMLInputElement>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  propsId: string;
  propsValue?: string;
};
/**
 * ユーザー名入力フォーム 使い方
 * @returns {JSX.Element} UIを返す
 * @param { FocusEventHandler } onBlur 発火させたいonBlurイベント関数
 * @param { ChangeEventHandler } onChange 任意項目 発火させたいonBlurイベント関数
 * @param { string } propsId input要素で指定するidの値
 * @param { string } propsValue 任意項目 input要素で指定するdefaultValueの値
 */
function UserNameForm({
  onBlur,
  onChange,
  propsId,
  propsValue,
}: UserNameFormProps): JSX.Element {
  return (
    <input
      required
      onBlur={onBlur}
      onChange={onChange}
      type="text"
      name="username"
      id={propsId}
      defaultValue={propsValue ? propsValue : ''}
      className="bg-category-gray p-[1%] sm:p-[2.6%] w-full"
    ></input>
  );
}
export default UserNameForm;
