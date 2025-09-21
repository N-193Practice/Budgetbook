import type { JSX } from 'react';
import Plus from '../../../assets/Plus.svg';
/**
 * 新規登録遷移ボタンコンポーネント
 * @returns {JSX.Element} 新規登録遷移ボタン
 */
function Createbutton(): JSX.Element {
  return (
    <button className="flex items-center max-w-[clamp(40px,14.66vw,110px)] sm:max-w-[clamp(40px,5.73vw,110px)] w-full bg-yellow rounded-full text-white text-[clamp(6px,2.133vw,16px)] sm:text-[clamp(6px,0.833vw,16px)] px-[clamp(6px,3.06vw,23px)] sm:px-[clamp(6px,1.12vw,23px)] py-[clamp(2px,1.466vw,11px)] sm:py-[clamp(2px,0.52vw,10px)] cursor-pointer">
      <img
        src={Plus}
        alt="作成"
        aria-hidden="true"
        width="20"
        height="20"
        className="w-[clamp(5px,2.66vw,20px)] sm:w-[clamp(5px,1.042vw,20px)]"
      />
      <span className="ms-[clamp(2px,1.066vw,8px)] sm:ms-[clamp(2px,0.52vw,10px)]">
        作成
      </span>
    </button>
  );
}
export default Createbutton;
