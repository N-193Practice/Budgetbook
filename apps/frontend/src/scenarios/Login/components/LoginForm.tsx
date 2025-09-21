import { useEffect, useState, type FormEvent, type JSX } from 'react';
import { Link, useNavigate } from 'react-router';
import { NAVIGATE } from '../../../utils/navigate';
import ErrorMessage from '../../../components/ErrorMessage';
import SubmitButton from '../../../components/SubmitButton';
import MailAddress from '../../../components/MailAddress';
import Password from '../../../components/Password';
import checkSession from '../../../utils/api/checkSession';
import handleLogin from '../../../utils/api/handleLogin';

/**
 * ログインフォーム
 * @returns {JSX.Element} ログインフォーム
 */
function LoginForm(): JSX.Element {
  const navigate = useNavigate();
  const [mailAddressCheck, setMailAddressCheck] = useState<boolean>(true);
  const [passwordCheck, setPasswordCheck] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [disabled, setDisabled] = useState<boolean>(true);
  useEffect(() => {
    if (mailAddressCheck == true || passwordCheck == true) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [mailAddressCheck, passwordCheck]);

  /**
   * ログインボタン押下後の処理を行う関数
   * @param {FormEvent<HTMLFormElement>} e form要素のevent
   * @returns {Promise<void>} 返り値なし。ページ遷移または、画面にエラーメッセージを表示させる
   */
  const submitHandler = async (
    e: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    try {
      e.preventDefault();
      const formdata = new FormData(e.target as HTMLFormElement);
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
       * ログイン処理
       */
      const handleLoginResult = await handleLogin(mailaddress, password);
      switch (handleLoginResult.statusCode) {
        case 200:
          navigate(NAVIGATE.B01);
          return;
        case 422:
          setErrorMessage(handleLoginResult.message);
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
    <form className="pt-[1.822vw]" onSubmit={(e) => submitHandler(e)}>
      <ErrorMessage>{errorMessage}</ErrorMessage>
      <div className="max-w-[clamp(100px,50vw,375px)] sm:max-w-[clamp(150px,15.625vw,300px)] mx-auto">
        <div className="pt-[8%] flex flex-col gap-[clamp(30px,3.15vw,60px)]">
          <MailAddress
            setState={setMailAddressCheck}
            onChange={resetErrorMessage}
          />
          <Password setState={setPasswordCheck} onChange={resetErrorMessage} />
        </div>
      </div>
      <div className="text-center">
        <p className="text-[clamp(10px,2.666vw,20px)] sm:text-[clamp(10px,1.0416vw,20px)] mt-[3em] sm:mt-[4.635vw] mb-[5em] sm:mb-[3.02vw]">
          新規登録がまだの方は
          <Link to="/register" className="text-secondary underline">
            こちら
          </Link>
          から
        </p>
        <SubmitButton bgcolor={'bg-yellow'} disabled={disabled}>
          ログイン
        </SubmitButton>
      </div>
    </form>
  );
}
export default LoginForm;
