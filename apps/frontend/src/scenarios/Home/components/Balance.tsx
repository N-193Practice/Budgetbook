import { type JSX } from 'react';
import BalanceItem from './BalanceItem';
/**
 * typeについて
 * @typedef { Object } BalanceProps
 * @property { number } income 収入
 * @property { number } expense 支出
 * @property { number } balance 収支
 */
type BalanceProps = {
  income: number;
  expense: number;
  balance: number;
};
/**
 * 収支コンポーネント
 * @param { number } income 収入
 * @param { number } expense 支出
 * @param { number } balance 収支
 * @returns {JSX.Element} 収支コンポーネント
 */

function Balance({ income, expense, balance }: BalanceProps): JSX.Element {
  return (
    <div className="flex flex-col sm:flex-row w-[85%] sm:w-full h-full sm:h-auto justify-center gap-y-[clamp(4px,2.66vw,1.5vh)] sm:gap-x-[clamp(20px,3.854vw,74px)]">
      <BalanceItem label="収入" amount={income} type="income" />
      <BalanceItem label="支出" amount={expense} type="expense" />
      <BalanceItem label="収支" amount={balance} type="total" />
    </div>
  );
}

export default Balance;
