import type { JSX } from 'react';
import PageLabel from '../../components/PageLabel';
import LoginForm from './components/LoginForm';
import Footer from '../../components/Footer';

/**
 * ログイン画面
 * @returns {JSX.Element} ログイン画面
 */
function Login(): JSX.Element {
  return (
    <div className="flex flex-col h-screen">
      <div className="box-border container max-w-sm mx-auto grow flex items-center">
        <div className="w-full">
          <PageLabel>ログイン</PageLabel>
          <LoginForm />
        </div>
      </div>
      <Footer />
    </div>
  );
}
export default Login;
