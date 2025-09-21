import { useEffect, useState, type JSX, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { NAVIGATE } from '../../../utils/navigate';
import EditUserName from './EditUserName';
import EditMailAddress from './EditMailAddress';
import EditPassword from './EditPassword';
import ErrorMessage from '../../../components/ErrorMessage';
import SubmitButton from '../../../components/SubmitButton';
import CancelButton from '../../../components/CancelButton';
import checkSession from '../../../utils/api/checkSession';
import handleEditUser from '../../../utils/api/handleEditUser';
/**
 * typeについて
 * @typedef { Objact } EditUserProps
 * @property { string } user_name ユーザー名
 * @property { string } mail メールアドレス
 * @property { string } password パスワード
 */
type EditUserProps = {
  user_name: string;
  mail: string;
  password: string;
};

/**
 * ユーザー編集フォームコンポーネント
 * @returns { JSX.Element } ユーザー編集フォーム
 */

function EditUserForm({ props }: { props: EditUserProps }): JSX.Element {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [userCheck, setUserCheck] = useState<boolean>(false);
  const [mailAddressCheck, setMailAddressCheck] = useState<boolean>(false);
  const [passwordCheck, setPasswordCheck] = useState<boolean>(false);
  const [differenceCheck, setDifferenceCheck] = useState<boolean>(true);
  const [disabled, setDisabled] = useState<boolean>(true);
  useEffect(() => {
    if (
      userCheck == true ||
      mailAddressCheck == true ||
      passwordCheck == true ||
      differenceCheck == true
    ) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [userCheck, mailAddressCheck, passwordCheck, differenceCheck]);
  /**
   * 保存ボタン押下後の会員更新処理をする関数
   * @param e form要素のevent
   * @returns 返り値なし。ページ遷移または、画面にエラーメッセージを表示させる
   */
  const submitHander = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    try {
      e.preventDefault();
      const formdata = new FormData(e.target as HTMLFormElement);
      const username = String(formdata.get('username'));
      const mailaddress = String(formdata.get('mailaddress'));
      const password = String(formdata.get('password'));
      /**
       * セッション確認
       */
      const checkSessionResult = await checkSession();
      switch (checkSessionResult.statusCode) {
        case 401:
          navigate(NAVIGATE.U01);
          return;
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 200:
          break;
        default:
          throw new Error();
      }
      /**
       * 会員更新処理
       */
      const handleEditUserResult = await handleEditUser({
        user_name: username,
        email: mailaddress,
        password: password,
      });
      switch (handleEditUserResult.statusCode) {
        case 200:
          navigate(NAVIGATE.U03);
          return;
        case 409:
          navigate(NAVIGATE.E02);
          return;
        case 422:
          setErrorMessage(handleEditUserResult.message);
          return;
        case 500:
          navigate(NAVIGATE.E01);
          return;
        default:
          throw new Error();
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      navigate(NAVIGATE.E01);
      return;
    }
  };
  /**
   * 画面のエラーメッセージを初期化する関数
   * @returns { void } 何も返さない
   */
  const resetErrorMessage = (): void => {
    setErrorMessage('');
  };
  return (
    <form
      onSubmit={(e) => submitHander(e)}
      className="mt-[clamp(16px,5.2vw,39px)] sm:mt-[clamp(20px,3.23vw,62px)]"
    >
      <ErrorMessage>{errorMessage}</ErrorMessage>

      <div className="max-w-[clamp(200px,15.625vw,300px)] mx-auto flex flex-col mt-[clamp(8px,2.53vw,19px)] sm:mt-[clamp(8px,1.2vw,23px)] gap-y-[clamp(12px,4.266vw,32px)] sm:gap-y-[clamp(8px,2.08vw,40px)] ">
        <EditUserName
          prop={props.user_name}
          setState={setUserCheck}
          setDifferenceState={setDifferenceCheck}
          onChange={resetErrorMessage}
        />
        <EditMailAddress
          prop={props.mail}
          setState={setMailAddressCheck}
          setDifferenceState={setDifferenceCheck}
          onChange={resetErrorMessage}
        />
        <EditPassword
          prop={props.password}
          setState={setPasswordCheck}
          setDifferenceState={setDifferenceCheck}
          onChange={resetErrorMessage}
        />
      </div>
      <div className="flex justify-between max-w-[clamp(180px,54.13vw,406px)] sm:max-w-[clamp(200px,21.87vw,420px)] mt-[clamp(30px,9.33vw,70px)] sm:mt-[clamp(30px,3.90vw,75px)] mx-auto">
        <SubmitButton bgcolor={'bg-yellow'} disabled={disabled}>
          保存
        </SubmitButton>
        <Link
          to="/mypage"
          className="max-w-[clamp(50px,23.33vw,175px)] sm:max-w-[clamp(80px,9.114vw,175px)] w-full"
        >
          <CancelButton textcolor={'text-yellow'} bordercolor={'border-yellow'}>
            キャンセル
          </CancelButton>
        </Link>
      </div>
    </form>
  );
}
export default EditUserForm;
