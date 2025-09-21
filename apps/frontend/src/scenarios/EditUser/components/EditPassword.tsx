import {
  useState,
  type JSX,
  type ChangeEventHandler,
  type FocusEvent,
} from 'react';
import PasswordLabel from '../../../components/PasswordLabel';
import PasswordForm from '../../../components/PasswordForm';
import FormErrorMessage from '../../../components/FormErrorMessage';
import { VALIDATE_MESSAGES } from '../../../utils/message';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } EditPasswordProps
 * @property { string } パスワード
 * @property { T } state 宣言されたuseStateの第一引数
 * @property { React.Dispatch<React.SetStateAction<T>> } setState 宣言されたuseStateの第二引数
 * @property { React.Dispatch<React.SetStateAction<T>> } setDifferenceState 宣言されたuseStateの第二引数
 * @property { ChangeEventHandler } onChange onChangeイベント
 */
type EditPasswordProps<T> = {
  prop: string;
  state?: T;
  setState: React.Dispatch<React.SetStateAction<T>>;
  setDifferenceState: React.Dispatch<React.SetStateAction<T>>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
};
/**
 * パスワード編集フォーム 使い方
 * @returns {JSX.Element} パスワード編集フォーム
 * @param {string} prop APIから取得されたパスワード
 * @param { T } state 任意項目 宣言されたuseStateの第一引数 バリデーションチェックで使用する
 * @param { React.SetStateAction<T> } setState 宣言されたuseStateの第二引数 バリデーションチェックで使用する
 * @param { React.SetStateAction<T> } setDifferenceState 差分チェックuseStateの第二引数
 * @param { ChangeEventHandler } onChange 任意項目 発火させたいonChangeイベント関数
 */
function EditPassword({
  prop,
  setState,
  setDifferenceState,
  onChange,
}: EditPasswordProps<boolean>): JSX.Element {
  const [message, setMessage] = useState<string>('');
  const validationchack = (e: FocusEvent<HTMLInputElement, Element>) => {
    const value = e.target.value;
    if (value.length >= 8 && value.length < 32) {
      setMessage('');
      setState(false);
    } else {
      setMessage(VALIDATE_MESSAGES.PASSWORD.LENGTH_ERROR);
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
      <PasswordLabel propsFor="password" />
      <div className="relative">
        <PasswordForm
          propsId="password"
          propsValue={prop}
          onBlur={(e) => validationchack(e)}
          onChange={onChange}
        />
        <div className="absolute leading-0 left-0 bottom-[-0.4em] sm:bottom-[-0.6em]">
          <FormErrorMessage>{message}</FormErrorMessage>
        </div>
      </div>
    </div>
  );
}
export default EditPassword;
