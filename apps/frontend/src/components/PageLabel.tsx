import type { JSX } from 'react';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } PageLabelProps
 * @property { string } children 表示させたい文字
 * @property { string } [className] 追加のクラス名
 */
type PageLabelProps = {
  children: string;
  className?: string;
};
/**
 * ページラベル 使い方
 * @returns {JSX.Element} ページラベル
 * @param {string} children 表示させたい文字列
 * @param { string } [className] 追加のクラス名
 */
function PageLabel({ children, className }: PageLabelProps): JSX.Element {
  return (
    <h2
      className={`text-center text-[clamp(6px,3.88vw,28px)] font-semibold font-family sm:text-[clamp(18px,1.66vw,32px)] ${
        className ?? ''
      }`}
    >
      {children}
    </h2>
  );
}
export default PageLabel;
