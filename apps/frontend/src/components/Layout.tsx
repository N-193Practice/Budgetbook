import { Suspense, useEffect, useState, type JSX } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { NAVIGATE } from '../utils/navigate';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import getUser from '../utils/api/getUser';

/**
 * サイドバーコンポーネント
 * @returns {JSX.Element} サイドバーコンポーネント
 */
function Layout(): JSX.Element {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [pathname, setPathname] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  /**
   * ユーザー名取得
   * CheckSessionLayoutRouteObjectコンポーネントから
   * pathnameに差分が発生したらユーザー名を取得をする
   */
  useEffect(() => {
    if (pathname == '') {
      return;
    }
    const getUserName = async (): Promise<void> => {
      try {
        const getUserResult = await getUser();
        switch (getUserResult.statusCode) {
          case 200:
            setUserName(getUserResult.user?.user_name || '');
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
    getUserName();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div className="font-family grid sm:grid-cols-[15.625vw_1fr] grid-rows-[clamp(2.6vh,11.06vw,6.222vh)_1fr_clamp(1.8vh,9.733vw,5.472vh)] sm:grid-rows-[clamp(2.5vh,4.22vw,7.5vh)_1fr_clamp(1.2vh,2.09vw,3.7vh)] h-screen">
      {/* サイドバー */}
      <div className="col-[1/3] absolute sm:relative sm:col-[1/2] sm:row-[1/3]">
        <Sidebar state={isSidebarOpen} setState={setIsSidebarOpen} />
      </div>

      {/* ヘッダー */}
      <Header
        userName={userName}
        state={isSidebarOpen}
        setState={setIsSidebarOpen}
      />
      {/* メインコンテンツをOutletで表示*/}
      <main className="bg-white overflow-y-auto col-[1/3] sm:col-[2/3]">
        <Suspense>
          <Outlet context={setPathname} />
        </Suspense>
      </main>
      {/* フッター */}
      <Footer />
    </div>
  );
}

export default Layout;
