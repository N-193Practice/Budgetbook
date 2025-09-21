import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import PageLabel from '../../components/PageLabel';
import EditUserForm from './components/EditUserForm';
import getUser from '../../utils/api/getUser';
import { NAVIGATE } from '../../utils/navigate';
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
 * 会員編集画面
 * @returns { JSX.Element } 会員編集
 */
function EditUser(): JSX.Element {
  const [user, setUserData] = useState<EditUserProps | null>(null);
  const navigate = useNavigate();

  // BF-04を呼びユーザー情報を遷移時に表示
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
  }, [navigate]);

  return (
    <div className="mt-[clamp(6vh,28.66vw,16.11vh)] sm:mt-[13.8vh]">
      <PageLabel>編集</PageLabel>
      {user && <EditUserForm props={user} />}
    </div>
  );
}
export default EditUser;
