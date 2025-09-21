import PageLabel from '../../components/PageLabel';
import MypageData from './components/MypageData';
import LeaveMessage from './components/LeaveMessage';
import LinkButton from '../../components/LinkButton';
import CancelButton from '../../components/CancelButton';
import Popup from '../../components/Popup';
import { Link, useNavigate } from 'react-router';
import { useEffect, useState, type JSX } from 'react';
import { NAVIGATE } from '../../utils/navigate';
import checkSession from '../../utils/api/checkSession';
import getUser from '../../utils/api/getUser';
import handleDeleteUser from '../../utils/api/handleDeleteUser';
/**
 * typeについて
 * @typedef { Objact } UserProps
 * @property { string } user_name ユーザー名
 * @property { string } mail メールアドレス
 * @property { string } password パスワード
 */
type UserProps = {
  user_name: string;
  mail: string;
  password: string;
};
/**
 * マイページ画面
 * @returns {JSX.Element} マイページ
 */
function Mypage(): JSX.Element {
  const [popup, setPopup] = useState<boolean>(false);
  const navigate = useNavigate();
  const [userdata, setUserData] = useState<UserProps | null>(null);
  /**
   * useEffectを使ってユーザー情報を取得する
   * 取得できなかった場合、各エラーページに遷移する
   */
  useEffect(() => {
    const getUserHandler = async () => {
      try {
        const getuserResult = await getUser();
        switch (getuserResult.statusCode) {
          case 200:
            setUserData(getuserResult.user);
            return;
          case 409:
            navigate(NAVIGATE.E02);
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
    getUserHandler();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /**
   * 退会処理をする関数
   * @returns { Promise<void> } 退会処理完了後退会完了ページに遷移する
   */
  const leaveUserHandler = async (): Promise<void> => {
    try {
      /**
       * セッション確認
       */
      const checkSessionResult = await checkSession();
      switch (checkSessionResult.statusCode) {
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 401:
          navigate(NAVIGATE.U01);
          return;
        case 200:
          break;
        default:
          throw new Error();
      }
      /**
       * 退会処理
       */
      const handleDeleteUserResult = await handleDeleteUser();
      switch (handleDeleteUserResult.statusCode) {
        case 200:
          navigate(NAVIGATE.U05);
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
  return (
    <>
      <div className="mt-[clamp(6vh,28.66vw,16.11vh)] sm:mt-[13.8vh]">
        <PageLabel>マイページ</PageLabel>
        <div className="mt-[clamp(14px,7.466vw,56px)] sm:mt-[clamp(12px,2.135vw,41px)] mb-[clamp(12px,5.066vw,38px)] sm:mb-[clamp(25px,3.645vw,70px)]">
          {userdata && <MypageData props={userdata} />}
        </div>
        <div className="leading-none mb-[clamp(16px,5.733vw,43px)] sm:mb-[clamp(30px,3.64vw,70px)] text-center">
          <span className="text-[clamp(8px,2.66vw,20px)] sm:text-[clamp(8px,1.0416vw,20px)]">
            退会希望の方は
            <span
              className="text-secondary underline cursor-pointer"
              onClick={() => setPopup(true)}
            >
              こちら
            </span>
          </span>
        </div>
        <div className="flex justify-center">
          <Link
            to="/edit-user"
            className="max-w-[clamp(50px,23.33vw,175px)] sm:max-w-[clamp(80px,9.114vw,175px)] w-full"
          >
            <LinkButton bgcolor={'bg-blue'}>編集</LinkButton>
          </Link>
        </div>
      </div>

      {popup && (
        <Popup>
          <div className="pt-[clamp(30px,4.53vw,87px)] pb-[clamp(30px,5.416vw,104px)] bg-white max-w-[clamp(250px,82.4vw,618px)] sm:max-w-[clamp(200px,38.23vw,734px)] w-full flex  flex-col items-center">
            <LeaveMessage />
            <div className="flex max-w-[clamp(180px,61.33vw,460px)] sm:max-w-[clamp(150px,25.26vw,485px)] justify-between w-full mx-auto">
              <LinkButton bgcolor={'bg-red'} onClick={() => leaveUserHandler()}>
                退会
              </LinkButton>
              <CancelButton
                textcolor={'text-red'}
                bordercolor={'border-red'}
                onClick={() => setPopup(false)}
              >
                キャンセル
              </CancelButton>
            </div>
          </div>
        </Popup>
      )}
    </>
  );
}
export default Mypage;
