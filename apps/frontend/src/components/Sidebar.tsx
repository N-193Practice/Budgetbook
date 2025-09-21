import { useNavigate } from 'react-router';
import { type JSX } from 'react';
import {
  HomeIcon,
  ClipboardDocumentListIcon,
  UserIcon,
  ArrowLeftStartOnRectangleIcon,
} from '@heroicons/react/24/solid';
import { NAVIGATE } from '../utils/navigate';
import checkSession from '../utils/api/checkSession';
import handleLogout from '../utils/api/handleLogout';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @property { string } props.userName - ユーザー名
 * @property { boolean } props.state - ドロワーの開閉状態
 * @property { React.Dispatch<React.SetStateAction<boolean>> } props.setState - ドロワーの開閉
 */
type SidebarProps = {
  state: boolean;
  setState: React.Dispatch<React.SetStateAction<boolean>>;
};
/**
 * サイドバーコンポーネント
 * @returns {JSX.Element} サイドバーコンポーネント
 */
function Sidebar({ state, setState }: SidebarProps): JSX.Element {
  const navigate = useNavigate();
  /**
   * サイドバー・ドロワーの一覧を管理する定数
   * @property { string } label 表示する文字
   * @property {()=>void} onclick ページ遷移など処理したい内容
   * @property { JSX.Element } icon 表示するアイコン アイコンのCSSもここに記入する
   */
  const menuItems = [
    {
      label: 'ホーム',
      onclick: () => {
        navigate(NAVIGATE.B01);
        setState(false);
      },
      icon: (
        <HomeIcon className="w-[clamp(6px,2.8vw,21px)] sm:w-[clamp(10px,1.875vw,36px)]" />
      ),
    },
    {
      label: '家計簿詳細一覧',
      onclick: () => {
        navigate(NAVIGATE.B02);
        setState(false);
      },
      icon: (
        <ClipboardDocumentListIcon className="w-[clamp(6px,2.8vw,21px)] sm:w-[clamp(10px,1.875vw,36px)]" />
      ),
    },
    {
      label: 'マイページ',
      onclick: () => {
        navigate(NAVIGATE.U03);
        setState(false);
      },
      icon: (
        <UserIcon className="w-[clamp(6px,2.8vw,21px)] sm:w-[clamp(10px,1.875vw,36px)]" />
      ),
    },
    {
      label: 'ログアウト',
      onclick: () => {
        LogoutHandler();
        setState(false);
      },
      icon: (
        <ArrowLeftStartOnRectangleIcon className="w-[clamp(6px,2.8vw,21px)] sm:w-[clamp(10px,1.875vw,36px)]" />
      ),
    },
  ];
  /**
   * ログアウト押下後の処理を行う関数
   * @returns {Promise<void>} 返り値なし。ページ遷移をする
   */
  const LogoutHandler = async (): Promise<void> => {
    try {
      const checkSessionResult = await checkSession();
      switch (checkSessionResult.statusCode) {
        case 200:
          break;
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 401:
          navigate(NAVIGATE.U01);
          return;
        default:
          throw new Error();
      }
      /**
       * ログアウト処理
       */
      const handleLogoutResult = await handleLogout();
      switch (handleLogoutResult.statusCode) {
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 200:
          navigate(NAVIGATE.U01);
          return;
        default:
          throw new Error();
      }
    } catch {
      navigate(NAVIGATE.E01);
      return;
    }
  };
  return (
    <>
      <div
        className={`fixed inset-0 z-9 bg-gray-500/40 transition-opacity sm:hidden ${
          state ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      ></div>
      <aside
        className={`bg-drawer border-r z-10 border-r-secondary w-full h-full pt-[clamp(3vh,14.5vw,8.171vh)] sm:pt-[clamp(2.5vh,4.22vw,7.5vh)] ps-[clamp(12px,5.07vw,38px)] sm:ps-[clamp(10px,1.66vw,32px)] fixed sm:relative max-w-[43.6vw] sm:left-0 ${
          state ? 'left-0' : 'left-[-100%]'
        }`}
      >
        <ul className="flex flex-col leading-none gap-y-[clamp(1.8vh,7.2vw,4.04vh)] sm:gap-y-[clamp(2vh,2.39vw,4.26vh)]">
          {menuItems.map((item) => (
            <li key={item.label}>
              <span
                className="inline-flex items-center cursor-pointer"
                onClick={item.onclick}
              >
                {item.icon}
                <span className="ms-[1em] text-[clamp(10px,3.466vw,26px)] sm:text-[clamp(8px,1.04vw,20px)]">
                  {item.label}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}

export default Sidebar;
