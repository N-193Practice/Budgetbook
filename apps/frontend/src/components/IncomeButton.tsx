import { type JSX } from 'react';

/**
 * 収入ボタンのプロパティ型
 * @typedef {Object} IncomeButtonProps
 * @property {boolean} isActive ボタンがアクティブかどうか
 * @property {() => void} onClick ボタンクリック時のハンドラ
 * @property {string} [className] 追加のクラス名（オプション）
 */

type IncomeButtonProps = {
  isActive: boolean;
  onClick: () => void;
  className?: string;
};

/**
 * 収入（Income）を選択するためのボタンコンポーネント。
 *
 * @param {IncomeButtonProps} props コンポーネントのプロパティ
 * @returns {JSX.Element} ボタン要素
 */
function IncomeButton({ isActive, onClick, className }: IncomeButtonProps): JSX.Element {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        px-[clamp(10px,2.86vw,55px)]
        text-[clamp(10px,3.2vw,24px)]
        sm:text-[clamp(6px,0.9375vw,18px)]
        border-r border-black
        border
        w-full
        transition ${isActive ? 'bg-primary' : 'bg-white'} ${className || ''}`}
    >
      収入
    </button>
  );
}

export default IncomeButton;
