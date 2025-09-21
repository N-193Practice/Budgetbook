import { type JSX } from 'react';

/**
 * 支出ボタンのプロパティ型
 * @typedef {Object} ExpenseButtonProps
 * @property {boolean} isActive ボタンがアクティブかどうか
 * @property {() => void} onClick ボタンクリック時のハンドラ
 * @property {string} [className] 追加のクラス名（オプション）
 */

type ExpenseButtonProps = {
  isActive: boolean;
  onClick: () => void;
  className?: string;
};

/**
 * 支出（Expense）を選択するためのボタンコンポーネント。
 *
 * @param {ExpenseButtonProps} props コンポーネントのプロパティ
 * @returns {JSX.Element} ボタン要素
 */
function ExpenseButton({ isActive, onClick, className }: ExpenseButtonProps): JSX.Element {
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
      支出
    </button>
  );
}

export default ExpenseButton;
