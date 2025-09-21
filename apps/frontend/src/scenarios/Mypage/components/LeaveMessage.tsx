import type { JSX } from "react";
import ErrorIconUrl from "../../../assets/Error.svg";
/**
 * 退会確認メッセージコンポーネント
 * @returns { JSX.Element } 退会確認メッセージ
 */

function LeaveMessage(): JSX.Element {
  return (
    <>
      <div className="mb-[clamp(18px,5.6vw,42px)] sm:mb-[clamp(20px,2.5vw,48px)]">
        <img
          src={ErrorIconUrl}
          width={32}
          height={32}
          alt=""
          aria-hidden="true"
          className="w-[20px)] sm:w-[clamp(16px,1.66vw,32px)] h-[20px)] sm:h-[clamp(16px,1.66vw,32px)]"
        />
      </div>
      <span className="mb-[clamp(18px,5.73vw,43px)] sm:mb-[clamp(24px,3.117vw,61px)] text-[clamp(8px,2.66vw,20px)] sm:text-[clamp(8px,1.041vw,20px)]">
        データは全て消去されます
        <br />
        退会しますか？
      </span>
    </>
  );
}
export default LeaveMessage;
