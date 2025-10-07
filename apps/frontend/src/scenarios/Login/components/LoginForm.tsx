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
      setDisabled(true); // ログイン処理中はボタンを無効化
      
      const formdata = new FormData(e.target as HTMLFormElement);
      const mailaddress = String(formdata.get('mailaddress'));
      const password = String(formdata.get('password'));
      
      console.log('Login attempt started for:', mailaddress);
      
      /**
       * セッション確認
       */
      const checkSessionResult = await checkSession();
      console.log('Session check result:', checkSessionResult);
      
      switch (checkSessionResult.statusCode) {
        case 200:
          console.log('User already logged in, redirecting to home');
          navigate(NAVIGATE.B01);
          return;
        case 500:
          console.error('Session check server error');
          navigate(NAVIGATE.E01);
          return;
        case 401:
          console.log('No active session, proceeding with login');
          break;
        default:
          console.error('Unexpected session check result:', checkSessionResult);
          throw new Error('Unexpected session check result');
      }
      
      /**
       * ログイン処理
       */
      console.log('Attempting login...');
      const handleLoginResult = await handleLogin(mailaddress, password);
      console.log('Login result:', handleLoginResult);
      
      switch (handleLoginResult.statusCode) {
        case 200:
          console.log('Login successful, redirecting to home');
          navigate(NAVIGATE.B01);
          return;
        case 422:
          console.log('Login failed:', handleLoginResult.message);
          setErrorMessage(handleLoginResult.message);
          setDisabled(false); // エラー時はボタンを再有効化
          return;
        case 500:
          console.error('Login server error');
          navigate(NAVIGATE.E01);
          return;
        default:
          console.error('Unexpected login result:', handleLoginResult);
          throw new Error('Unexpected login result');
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      console.error('Login error:', err);
      setDisabled(false); // エラー時はボタンを再有効化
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
