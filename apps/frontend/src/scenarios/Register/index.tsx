import type { JSX } from 'react';
import PageLabel from '../../components/PageLabel';
import RegisterForm from './components/RegisterForm';
import Footer from '../../components/Footer';

/**
 * 新規登録画面
 * @returns {JSX.Element} 新規登録画面
 */
function Register(): JSX.Element {
  return (
    <div className="flex flex-col h-screen">
      <div className="box-border grow flex items-center">
        <div className="w-full">
          <PageLabel>新規登録</PageLabel>
          <RegisterForm />
        </div>
      </div>
      <Footer />
    </div>
  );
}
export default Register;
