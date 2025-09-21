import type { JSX } from 'react';
import Footer from '../../components/Footer';
import PageErrorMessage from '../../components/PageErrorMessage';
import { Link } from 'react-router';

/**
 * サーバーエラーページ
 * @returns {JSX.Element} サーバーエラーページ
 */

function ServerError(): JSX.Element {
  return (
    <div className="flex flex-col h-screen">
      <div className="box-border container mx-auto grow flex items-center">
        <div className="w-full font-family">
          <div className="mb-[clamp(26px,9.6vw,72px)] sm:mb-[clamp(28px,4.48vw,86px)]">
            <PageErrorMessage />
          </div>
          <div className="text-center font-semibold text-[clamp(8px,2.66vw,20px)] sm:text-[clamp(8px,1.42vw,20px)]">
            <Link
              to="/login"
              className="text-secondary underline cursor-pointer"
            >
              ログイン画面へ
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
export default ServerError;
