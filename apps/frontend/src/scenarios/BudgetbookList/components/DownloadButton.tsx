import type { JSX, ReactEventHandler } from 'react';
import downloadIcon from '../../../assets/Download.svg';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } DownloadButtonProps
 * @property { boolean } disabled 活性非活性
 * @property { ReactEventHandler } onClick onClickイベント
 */
type DownloadButtonProps = {
  disabled: boolean;
  onClick: ReactEventHandler;
};
/**
 * ダウンロードボタン
 * @param {boolean} disabled 活性・非活性
 * @param { ReactEventHandler } onClick onClickイベント
 * @returns { JSX.Element } ダウンロードボタン
 */
function DownloadButton({
  disabled,
  onClick,
}: DownloadButtonProps): JSX.Element {
  return (
    <button
      className={`${
        disabled ? 'bg-category-gray' : 'bg-primary'
      } leading-[0] rounded-full px-[clamp(16px,5.6vw,42px)] sm:px-[clamp(16px,2.187vw,42px)] py-[clamp(4px,1.33vw,10px)] sm:py-[clamp(2px,0.52vw,10px)] cursor-pointer `}
      disabled={disabled}
      onClick={onClick}
    >
      <img
        src={downloadIcon}
        alt="ダウンロード"
        aria-hidden="true"
        width="25"
        height="25"
        className="w-[clamp(10px,3.33vw,25px)] sm:w-[clamp(8px,1.3vw,25px)] inline"
      />
      <span className="align-middle text-[clamp(8px,2.66vw,20px)] sm:text-[clamp(8px,1.0416vw,20px)] ms-[0.5em] tracking-[0.25em]">
        ダウンロード
      </span>
    </button>
  );
}

export default DownloadButton;
