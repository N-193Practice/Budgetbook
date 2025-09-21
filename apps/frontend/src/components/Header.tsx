import { type JSX } from 'react';
import { XMarkIcon, Bars3Icon } from '@heroicons/react/24/solid';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } HeaderProps
 * @property { string } props.userName - ユーザー名
 * @property { boolean } props.state - ドロワーの開閉状態
 * @property { React.Dispatch<React.SetStateAction<boolean>> } props.setState - ドロワーの開閉
 */
type HeaderProps = {
  userName: string;
  state: boolean;
  setState: React.Dispatch<React.SetStateAction<boolean>>;
};

/**
 * ヘッダーコンポーネント
 * @returns {JSX.Element} ヘッダーコンポーネント
 * @param {HeaderProps} props - プロパティ
 * @param {string} props.userName - ユーザー名
 * @param { boolean } props.state - ドロワーの開閉状態
 * @param { React.Dispatch<React.SetStateAction<boolean>> } props.setState - ドロワーの開閉
 */
function Header({ userName, state, setState }: HeaderProps): JSX.Element {
  return (
    <header className="col-[1/3] sm:col-[2/3] bg-primary flex items-center justify-start sm:justify-between leading-none py-[clamp(8px,3.54vw,26.5px)] sm:py-[clamp(2px,0.73vw,14px)] ps-[clamp(10px,3.2vw,24px)] sm:ps-[clamp(20px,3.125vw,60px)] pe-[clamp(12px,4.533vw,34px)] sm:pe-[clamp(20px,3.125vw,60px)]">
      <div className="block sm:hidden z-200">
        {state ? (
          <button
            className="w-[clamp(10px,4vw,30px)] h-[clamp(10px,4vw,30px)] cursor-pointer"
            onClick={() => setState(false)}
          >
            <XMarkIcon className="w-full text-secondary" />
          </button>
        ) : (
          <button
            className="w-[clamp(10px,4vw,30px)] h-[clamp(10px,4vw,30px)] cursor-pointer"
            onClick={() => setState(true)}
          >
            <Bars3Icon className="w-full text-secondary" />
          </button>
        )}
      </div>

      <h1 className="font-bold text-secondary text-[clamp(10px,3.33vw,25px)] sm:text-[clamp(8px,1.354vw,26px)] ms-[clamp(10px,3.2vw,24px)] sm:ms-0 inline">
        おサイフ管理
      </h1>
      <span className="text-secondary text-[clamp(8px,2.66vw,20px)] sm:text-[clamp(8px,1.04vw,20px)] ms-auto ">
        <span className="font-bold">{userName}</span>
        さん
      </span>
    </header>
  );
}

export default Header;
