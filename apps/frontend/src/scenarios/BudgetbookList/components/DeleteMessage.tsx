import type { JSX } from 'react';
import ErrorIcon from '../../../assets/Error.svg';
/**
 * 家計簿データ削除確認メッセージコンポーネント
 * @returns { JSX } 家計簿データ削除確認メッセージ
 */
function DeleteMessage(): JSX.Element {
  return (
    <div className="mb-[clamp(12px,5.06vw,38px)] sm:mb-[clamp(20px,3.021vw,58px)]">
      <div className="w-[clamp(10px,3.33vw,25px)] sm:w-[clamp(18px,2.605vw,50px)] h-[clamp(10px,3.33vw,25px)] sm:h-[clamp(18px,2.605vw,50px)] mb-[clamp(12px,5.86vw,44px)] sm:mb-[clamp(20px,3.646vw,70px)] mx-auto">
        <img
          src={ErrorIcon}
          alt="icon"
          aria-hidden="true"
          width="50"
          height="50"
          className="w-full"
        />
      </div>
      <p className="text-center leading-none text-[clamp(6px,2.66vw,20px)] sm:text-[clamp(8px,1.042vw,20px)]">
        選択した家計簿を削除しますか？
      </p>
    </div>
  );
}
export default DeleteMessage;
