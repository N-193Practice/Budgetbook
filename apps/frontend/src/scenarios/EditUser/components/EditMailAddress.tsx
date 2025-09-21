import {
  useState,
  type JSX,
  type ChangeEventHandler,
  type FocusEvent,
} from 'react';
import MailAddressLabel from '../../../components/MailAddressLabel';
import MailAddressForm from '../../../components/MailAddressForm';
import FormErrorMessage from '../../../components/FormErrorMessage';
import { VALIDATE_MESSAGES } from '../../../utils/message';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } EditMailAddressProps
 * @property { string } メールアドレス
 * @property { T } state 宣言されたuseStateの第一引数
 * @property { React.Dispatch<React.SetStateAction<T>> } setState 宣言されたuseStateの第二引数
 * @property { React.Dispatch<React.SetStateAction<T>> } setDifferenceState 宣言されたuseStateの第二引数
 * @property { ChangeEventHandler } onChange onChangeイベント
 */
type EditMailAddressProps<T> = {
  prop: string;
  state?: T;
  setState: React.Dispatch<React.SetStateAction<T>>;
  setDifferenceState: React.Dispatch<React.SetStateAction<T>>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
};
/**
 * メールアドレス編集フォーム 使い方
 * @returns {JSX.Element} メールアドレス編集フォーム
 * @param {string} prop APIから取得されたメールアドレス
 * @param { T } state 任意項目 宣言されたuseStateの第一引数 バリデーションチェックで使用する
 * @param { React.SetStateAction<T> } setState 宣言されたuseStateの第二引数 バリデーションチェックで使用する
 * @param { React.SetStateAction<T> } setDifferenceState 差分チェックuseStateの第二引数
 * @param { ChangeEventHandler } onChange 任意項目 発火させたいonChangeイベント関数
 */

function EditMailAddress({
  prop,
  setState,
  setDifferenceState,
  onChange,
}: EditMailAddressProps<boolean>): JSX.Element {
  const [message, setMessage] = useState<string>('');
  const validationchack = (e: FocusEvent<HTMLInputElement, Element>) => {
    const value = e.target.value;
    const regex = new RegExp(
      // eslint-disable-next-line no-useless-escape
      /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i
    );
    if (value.length <= 0) {
      setMessage('');
      setState(true);
      return;
    }
    if (regex.test(value) == false) {
      setMessage(VALIDATE_MESSAGES.MAILADDRESS.FORMAT_ERROR);
      setState(true);
      return;
    }
    if (value.length <= 254) {
      setMessage('');
      setState(false);
    } else {
      setMessage(VALIDATE_MESSAGES.MAILADDRESS.LENGTH_ERROR);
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
      <MailAddressLabel propsFor="mailaddress" />
      <div className="relative">
        <MailAddressForm
          propsId="mailaddress"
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
export default EditMailAddress;
