import type { JSX } from 'react';
import Footer from '../../components/Footer';
import messageImage from '../../assets/LeaveMessageImage.png';
/**
 * 退会完了画面
 * @returns { JSX.Element } 退会完了画面
 */
function Leave(): JSX.Element {
  return (
    <div className="flex flex-col h-screen">
      <div className="box-border container max-w-[clamp(160px,57.6vw,432px)] sm:max-w-[clamp(260px,34.89vw,670px)] mx-auto grow flex flex-col justify-center items-center">
        <div className="mb-[clamp(16px,7.6vw,57px)] sm:mb-[clamp(30px,5vw,96px)]">
          <img
            src={messageImage}
            alt="ありがとう！"
            aria-hidden="true"
            width="670"
            height="206"
            className="w-full"
          />
        </div>
        <p className="text-[clamp(8px,2.66vw,20px)] sm:text-[clamp(14px,1.3vw,25px)] tracking-wide leading-[1.3] font-family">
          退会手続きが完了しました
          <br />
          ご利用ありがとうございました
        </p>
      </div>
      <Footer />
    </div>
  );
}
export default Leave;
