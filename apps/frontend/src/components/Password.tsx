import {
  useState,
  type ChangeEventHandler,
  type FocusEvent,
  type JSX,
} from 'react';
import PasswordLabel from './PasswordLabel';
import PasswordForm from './PasswordForm';
import FormErrorMessage from './FormErrorMessage';
import { VALIDATE_MESSAGES } from '../utils/message';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } PasswordProps
 * @property { T } state 宣言されたuseStateの第一引数
 * @property { React.Dispatch<React.SetStateAction<T>> } setState 宣言されたuseStateの第二引数
 * @property { ChangeEventHandler } onChange onChangeイベント
 */
type PasswordProps<T> = {
  state?: T;
  setState: React.Dispatch<React.SetStateAction<T>>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
};
/**
 * パスワードフォーム 使い方
 * @returns {JSX.Element} パスワードフォーム
 * @param { T } state 任意項目 宣言されたuseStateの第一引数 バリデーションチェックで使用する
 * @param { React.SetStateAction<T> } setState 宣言されたuseStateの第二引数 バリデーションチェックで使用する
 * @param { ChangeEventHandler } onChange 任意項目 発火させたいonChangeイベント関数
 */
function Password({ setState, onChange }: PasswordProps<boolean>): JSX.Element {
  const [message, setMessage] = useState<string>('');
  const validationchack = (e: FocusEvent<HTMLInputElement, Element>) => {
    const value = e.target.value;
    if (value.length >= 8 && value.length < 32) {
      setMessage('');
      setState(false);
    } else {
      setMessage(VALIDATE_MESSAGES.PASSWORD.LENGTH_ERROR);
      setState(true);
    }
  };

  return (
    <div className="flex flex-col">
      <PasswordLabel propsFor={'password'} />
      <div className="relative">
        <PasswordForm
          propsId={'password'}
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
export default Password;
