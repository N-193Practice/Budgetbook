import { type JSX } from 'react';
/**
 * typeについて
 * @typedef { object } BalanceItemProps
 * @property { string } label ラベル
 * @property { number } amount 金額
 * @property { 'income' | 'expense' | 'total' } type 項目
 */
type BalanceItemProps = {
  label: string;
  amount: number;
  type: 'income' | 'expense' | 'total';
};

/**
 * 収支詳細コンポーネント
 * @param { string } label ラベル
 * @param { number } amount 金額
 * @param {'income' | 'expense' | 'total'} type 項目 文字色に使われる
 * @returns
 */
function BalanceItem({ label, amount, type }: BalanceItemProps): JSX.Element {
  /**
   * 種別をもとカラーコードを返す関数
   * @returns { '#689af8' | '#ff5436' | '#ffa629' } 特定のカラーコードを返す
   */
  const getTextColor = (): '#689af8' | '#ff5436' | '#ffa629' => {
    if (type === 'income') return '#689af8';
    if (type === 'expense') return '#ff5436';
    return '#ffa629';
  };

  return (
    <div className="bg-[#E3E3E3] sm:basis-[clamp(100px,16.6vw,320px)] rounded-full reading-none">
      <div className="relative py-[clamp(4px,0.521vw,10px)] px-[clamp(10px,1.822vw,35px)]">
        <span className="text-[clamp(6px,2.4vw,18px)] sm:text-[clamp(10px,1.041vw,20px)] absolute top-0">
          {label}
        </span>
        <div className="size-fit ms-auto">
          <span
            style={{ color: getTextColor() }}
            className="font-semibold text-[clamp(10px,3.2vw,24px)] sm:text-[clamp(12px,1.25vw,24px)] me-[0.7em]"
          >
            {amount.toLocaleString()}
          </span>
          <span className="text-[clamp(6px,2.4vw,18px)] sm:text-[clamp(10px,1.041vw,20px)]">
            円
          </span>
        </div>
      </div>
    </div>
  );
}

export default BalanceItem;
