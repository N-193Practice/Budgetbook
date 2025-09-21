import {
  useState,
  type JSX,
  type ChangeEventHandler,
  type FocusEvent,
} from 'react';
import UserNameLabel from '../../../components/UserNameLabel';
import UserNameForm from '../../../components/UserNameForm';
import FormErrorMessage from '../../../components/FormErrorMessage';
import { VALIDATE_MESSAGES } from '../../../utils/message';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } EditUserName
 * @property { string } ユーザー名
 * @property { T } state 宣言されたuseStateの第一引数
 * @property { React.Dispatch<React.SetStateAction<T>> } setState 宣言されたuseStateの第二引数
 * @property { React.Dispatch<React.SetStateAction<T>> } setDifferenceState 宣言されたuseStateの第二引数
 * @property { ChangeEventHandler } onChange onChangeイベント
 */
type EditUserName<T> = {
  prop: string;
  state?: T;
  setState: React.Dispatch<React.SetStateAction<T>>;
  setDifferenceState: React.Dispatch<React.SetStateAction<T>>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
};
/**
 * ユーザー名編集フォーム 使い方
 * @returns {JSX.Element} ユーザー名編集フォーム
 * @param {string} prop APIから取得されたユーザー名
 * @param { T } state 任意項目 宣言されたuseStateの第一引数 バリデーションチェックで使用する
 * @param { React.SetStateAction<T> } setState 宣言されたuseStateの第二引数 バリデーションチェックで使用する
 * @param { React.SetStateAction<T> } setDifferenceState 差分チェックuseStateの第二引数
 * @param { ChangeEventHandler } onChange 任意項目 発火させたいonChangeイベント関数
 */

function EditUserName({
  prop,
  setState,
  setDifferenceState,
  onChange,
}: EditUserName<boolean>): JSX.Element {
  const [message, setMessage] = useState<string>('');
  const validationchack = (e: FocusEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.trim().length <= 0) {
      setMessage('');
      setState(true);
      return;
    }
    if (value.length !== value.trim().length) {
      setMessage(VALIDATE_MESSAGES.USER.FORMAT_ERROR);
      setState(true);
      return;
    }
    if (value.length <= 10) {
      setMessage('');
      setState(false);
    } else {
      setMessage(VALIDATE_MESSAGES.USER.LENGTH_ERROR);
      setState(true);
      return;
    }
    if (value == prop) {
      setMessage('');
      setDifferenceState(true);
    } else {
      setMessage('');
      setDifferenceState(false);
    }
  };
  return (
    <div className="flex flex-col">
      <UserNameLabel propsFor="username" />
      <div className="relative">
        <UserNameForm
          propsId="username"
          propsValue={prop}
          onBlur={(e) => validationchack(e)}
          onChange={onChange}
        ></UserNameForm>
        <div className="absolute leading-0 left-0 bottom-[-0.4em] sm:bottom-[-0.6em]">
          <FormErrorMessage>{message}</FormErrorMessage>
        </div>
      </div>
    </div>
  );
}
export default EditUserName;
