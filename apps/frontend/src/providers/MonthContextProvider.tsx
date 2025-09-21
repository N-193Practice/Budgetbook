import React, { type JSX, createContext, useState } from 'react';
import { useMonthSelector } from '../hooks/useMonthSelector';
/**
 * typeについて
 * @typedef {Object} MonthContextType
 * @property { string } month 年月の値
 * @property { React.Dispatch<React.SetStateAction<string>> } setMonth 年月の値を入れるコールバック
 */
export type MonthContextType = {
  selectedContextMonth: string;
  setSelectedContextMonth: React.Dispatch<React.SetStateAction<string>>;
};
const MonthContext = createContext<MonthContextType | undefined>(undefined);
/**
 * 登録一覧ページ、新規登録ページ間で使う年月の情報をやり取りするグローバルステートを呼び出すコンポーネント
 * @param {React.ReactNode} children 子要素
 * @returns {JSX.Element}
 */
function MonthContextProvider({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  const { getNowMonth } = useMonthSelector();
  const [selectedContextMonth, setSelectedContextMonth] =
    useState<string>(getNowMonth);
  return (
    <MonthContext.Provider
      value={{ selectedContextMonth, setSelectedContextMonth }}
    >
      {children}
    </MonthContext.Provider>
  );
}

export { MonthContextProvider, MonthContext };
