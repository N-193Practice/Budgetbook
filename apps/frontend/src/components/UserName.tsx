import {
  useState,
  type ChangeEventHandler,
  type FocusEvent,
  type JSX,
} from 'react';
import UserNameLabel from './UserNameLabel';
import UserNameForm from './UserNameForm';
import FormErrorMessage from './FormErrorMessage';
import { VALIDATE_MESSAGES } from '../utils/message';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } UserNameProps
 * @property { T } state 宣言されたuseStateの第一引数
 * @property { React.Dispatch<React.SetStateAction<T>> } setState 宣言されたuseStateの第二引数
 * @property { ChangeEventHandler } onChange onChangeイベント
 */
type UserNameProps<T> = {
  state?: T;
  setState: React.Dispatch<React.SetStateAction<T>>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
};
/**
 * ユーザー名フォーム 使い方
 * @returns {JSX.Element} ユーザー名フォーム
 * @param { T } state 任意項目 宣言されたuseStateの第一引数 バリデーションチェックで使用する
 * @param { React.SetStateAction<T> } setState 宣言されたuseStateの第二引数 バリデーションチェックで使用する
 * @param { ChangeEventHandler } onChange 任意項目 発火させたいonChangeイベント関数
 */
function UserName({ setState, onChange }: UserNameProps<boolean>): JSX.Element {
  const [message, setMessage] = useState<string>('');
  const validationchack = (e: FocusEvent<HTMLInputElement, Element>) => {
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
      setMessage(VALIDATE_MESSAGES.USER.FORMAT_ERROR);
      setState(true);
    }
  };
  return (
    <div className="flex flex-col">
      <UserNameLabel propsFor="username" />
      <div className="relative">
        <UserNameForm
          propsId="username"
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
export default UserName;
