import { useEffect, useState, type FormEvent, type JSX } from 'react';
import { Link, useNavigate } from 'react-router';
import { NAVIGATE } from '../../../utils/navigate';
import ErrorMessage from '../../../components/ErrorMessage';
import SubmitButton from '../../../components/SubmitButton';
import UserName from '../../../components/UserName';
import MailAddress from '../../../components/MailAddress';
import Password from '../../../components/Password';
import CancelButton from '../../../components/CancelButton';
import checkSession from '../../../utils/api/checkSession';
import handleLogin from '../../../utils/api/handleLogin';
import handleRegisterUser from '../../../utils/api/handleRegisterUser';
/**
 * ユーザー登録フォーム
 * @returns {JSX.Element} ユーザー登録フォーム
 */
function RegisterForm(): JSX.Element {
  const navigate = useNavigate();
  const [userCheck, setUserCheck] = useState<boolean>(true);
  const [mailAddressCheck, setMailAddressCheck] = useState<boolean>(true);
  const [passwordCheck, setPasswordCheck] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [disabled, setDisabled] = useState<boolean>(true);
  useEffect(() => {
    if (
      userCheck == true ||
      mailAddressCheck == true ||
      passwordCheck == true
    ) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [userCheck, mailAddressCheck, passwordCheck]);
  /**
   * onSubmitが発火したときに処理をする関数
   * 主に会員登録をする内容
   * @param { FormEvent<HTMLFormElement> } e event
   * @returns { void } 何も返さない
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
        case 200:
          navigate(NAVIGATE.B01);
          return;
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 401:
          break;
        default:
          throw new Error();
      }
      /**
       * ユーザー登録
       */
      const handleRegisterUserResult = await handleRegisterUser(
        username,
        mailaddress,
        password
      );
      switch (handleRegisterUserResult.statusCode) {
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 422:
          setErrorMessage(handleRegisterUserResult.message);
          return;
        case 200:
          break;
        default:
          throw new Error();
      }
      /**
       * ログイン処理
       */
      const handleLoginResult = await handleLogin(mailaddress, password);
      switch (handleLoginResult.statusCode) {
        case 200:
          navigate(NAVIGATE.B01);
          return;
        case 422:
          navigate(NAVIGATE.E01);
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
   * エラーメッセージの内容を初期化するかんすう
   * @returns { void } 何も返さない
   */
  const resetErrorMessage = (): void => {
    setErrorMessage('');
  };
  return (
    <form className="pt-[1.822vw]" onSubmit={(e) => submitHander(e)}>
      <ErrorMessage>{errorMessage}</ErrorMessage>
      <div className="max-w-[clamp(100px,50vw,375px)] sm:max-w-[clamp(150px,15.625vw,300px)] mx-auto">
        <div className="pt-[8%] flex flex-col gap-[clamp(10px,4.266vw,32px)] sm:gap-[clamp(10px,2.08vw,40px)]">
          <UserName setState={setUserCheck} onChange={resetErrorMessage} />
          <MailAddress
            setState={setMailAddressCheck}
            onChange={resetErrorMessage}
          />
          <Password setState={setPasswordCheck} onChange={resetErrorMessage} />
        </div>
      </div>
      <div className="mt-[3em] sm:mt-[4.635vw] mx-auto flex justify-between max-w-[clamp(100px,61.6vw,462px)] sm:max-w-[clamp(100px,28.38vw,545px)]">
        <SubmitButton bgcolor={'bg-yellow'} disabled={disabled}>
          登録
        </SubmitButton>
        <Link
          to="/login"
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
export default RegisterForm;
