import type { JSX } from "react";
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } PopupProps
 * @property { React.ReactNode } children ポップアップで表示したいもの
 */
type PopupProps = {
  children: React.ReactNode;
};
/**
 * ポップアップコンポーネント
 * ポップアップの背景を表示する。
 * childrenにポップアップで表示したいものをJSXで記入する
 * @param {React.ReactNode} children 子要素
 * @returns {JSX.Element} ポップアップ
 */
function Popup({ children }: PopupProps): JSX.Element {
  return (
    <div className="z-1000 bg-gray-500/40 w-screen h-screen fixed top-0 left-0 flex items-center justify-center">
      {children}
    </div>
  );
}
export default Popup;
