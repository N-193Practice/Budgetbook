import { useContext } from 'react';
import {
  MonthContext,
  type MonthContextType,
} from '../providers/MonthContextProvider';
/**
 * 年月のコンテキストを利用するカスタムフック。
 * Provider の内部でない場合にエラーを出す。
 * @returns {object} - 年月のコンテキスト。
 */
export function useMonthContext(): MonthContextType {
  const context = useContext(MonthContext);
  if (!context) {
    throw new Error(
      'useMonthContext must be used within a SelectedMonthProvider'
    );
  }
  return context;
}
