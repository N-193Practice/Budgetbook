import { type JSX } from 'react';
import humanImage from '../assets/ErrorPageImage.png';
/**
 * エラーページ メッセージコンポーネント
 * @returns {JSX.Element} エラーページ メッセージ
 */
function PageErrorMessage(): JSX.Element {
  return (
    <div>
      <div className="max-w-[clamp(100px,33.6vw,252px)] sm:max-w-[clamp(100px,13.8vw,265px)] mx-auto mb-[clamp(26px,9.6vw,72px)] sm:mb-[clamp(32px,4.48vw,86px)]">
        <img
          src={humanImage}
          alt="おじぎをする人"
          aria-hidden="true"
          width="265"
          height="339"
          className="w-full"
        />
      </div>
      <div className="w-max mx-auto">
        <p className="text-[clamp(8px,2.66vw,20px)] sm:text-[clamp(14px,1.3vw,25px)] tracking-wide leading-[1.3]">
          申し訳ございません
          <br />
          エラーが発生したためページを表示できません
        </p>
      </div>
    </div>
  );
}

export default PageErrorMessage;
