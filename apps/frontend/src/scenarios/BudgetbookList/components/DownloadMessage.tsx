import type { JSX } from 'react';

/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } DownloadMessageProps
 * @property { string } month - ダウンロードする月
 */
type DownloadMessageProps = {
  month: string;
};

/**
 * 家計簿データCSVダウンロードメッセージコンポーネント
 * @returns { JSX } 家計簿データCSVダウンロードメッセージ
 * @param { DownloadMessageProps }  - コンポーネントのプロパティ
 * @property { string } month - ダウンロードする月
 */
function DownloadMessage({ month }: DownloadMessageProps): JSX.Element {
  return (
    <div className="mb-[clamp(12px,5.06vw,38px)] sm:mb-[clamp(20px,3.021vw,58px)]">
      <div className="w-[clamp(10px,3.33vw,25px)] sm:w-[clamp(18px,2.605vw,50px)] h-[clamp(10px,3.33vw,25px)] sm:h-[clamp(18px,2.605vw,50px)] mb-[clamp(8px,3vw,24px)] sm:mb-[clamp(12px,2vw,32px)] mx-auto"></div>
      <p className="text-center leading-none text-[clamp(6px,2.66vw,20px)] sm:text-[clamp(8px,1.042vw,20px)]">
        {month}分の家計簿を
        <br />
        CSVファイルとして出力しますか？
      </p>
    </div>
  );
}
export default DownloadMessage;
