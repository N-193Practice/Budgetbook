import { useState, useRef } from 'react';
import { DateTime } from 'luxon';
import type { CalendarApi } from '@fullcalendar/core';
import FullCalendar from '@fullcalendar/react';

/**
 * 通常のカレンダー用の月選択用のカスタムフック
 * 家計簿などで月を選択・変更するための状態と操作関数を提供
 * フルカレンダーとしてカスタムフックを利用する場合、
 * handleMonthChange関数は利用しない
 *
 * @param {string} [initialMonth] 初期表示する月（'yyyy-MM'形式、省略時は今月）
 * @param { "fullcalendar" } fullcalendar フルカレンダーの仕様としてカスタムフックを利用する(省略時はフルカレンダーとして利用しない)
 * @returns {Object} 月選択に関する状態と操作関数のオブジェクト
 * @returns {string} return.selectedMonth 現在選択中の月（'yyyy-MM'形式）
 * @returns {(month: string) => void} return.setSelectedMonth 選択月を直接設定する関数
 * @returns {(month: string) => void} return.handleMonthChange 月変更時のハンドラ
 * @returns {{month:string} => void } return.handleMonthChangeFullCalendar フルカレンダーで使う月変更時のハンドラ
 * @returns {() => void} return.handlePrevMonth 前月に移動する関数
 * @returns {() => void} return.handleNextMonth 次月に移動する関数
 * @returns {boolean} return.isPrevDisabled 前月ボタンが無効かどうか
 * @returns {boolean} return.isNextDisabled 次月ボタンが無効かどうか
 * @returns {{start: string, end: string}} return.validRange 選択可能な月の範囲（ISO日付文字列）
 * @returns { string } return.getNowMonth useStateを使わず当月を取得する関数
 */
export function useMonthSelector(
  initialMonth?: string,
  fullcalendar?: 'fullcalendar'
) {
  const now = DateTime.now().startOf('month');
  const minMonth = now.minus({ months: 11 });
  const maxMonth = now;

  const [selectedMonth, setSelectedMonth] = useState(
    initialMonth || now.toFormat('yyyy-MM')
  );
  const calendarRef = useRef<FullCalendar | null>(null);
  const selected = DateTime.fromFormat(selectedMonth, 'yyyy-MM');
  const isPrevDisabled = selected <= minMonth;
  const isNextDisabled = selected >= maxMonth;

  /**
   * 当月をyyyy-MMの形式で取得する関数
   * useStateを使わず値を使いたい場合に使用する
   */
  const getNowMonth = (): string => {
    return initialMonth || now.toFormat('yyyy-MM');
  };

  /**
   * 現在月を基準に 有効範囲(validRange)をつくる
   * フルカレンダーとして利用するかどうかで、endの値が可変する
   * 家計簿編集・新規登録で使う日付入力フォームはフルカレンダー仕様じゃない方を使う
   */
  const validRange = {
    start: minMonth.toISODate(),

    end: fullcalendar
      ? maxMonth.plus({ months: 1 }).toISODate()
      : maxMonth.endOf('month').toISODate(),
  };

  /**
   * 月を直接設定する関数
   * @param {string} month - 'yyyy-MM'形式の月文字列
   */
  const handleMonthChange = (month: string): void => setSelectedMonth(month);
  /**
   * 月を直接設定するフルカレンダー仕様の関数
   * @param {string} month - 'yyyy-MM'形式の月文字列
   */
  const handleMonthChangeFullCalendar = (month: string): void => {
    setSelectedMonth(month);
    const calendarApi: CalendarApi | undefined = calendarRef.current?.getApi();
    calendarApi?.gotoDate(`${month}-01`);
  };

  /**
   * 前月に移動する関数
   * @returns {void}
   * 前月が選択可能な範囲内であれば、選択月を更新
   */
  const handlePrevMonth = (): void => {
    const prev = selected.minus({ months: 1 });
    if (prev >= minMonth) {
      if (fullcalendar) {
        const newMonth = prev.toFormat('yyyy-MM');
        handleMonthChangeFullCalendar(newMonth);
      } else {
        setSelectedMonth(prev.toFormat('yyyy-MM'));
      }
    }
  };

  /**
   * 次月に移動する関数
   * @returns {void}
   * 次月が選択可能な範囲内であれば、選択月を更新
   */
  const handleNextMonth = (): void => {
    const next = selected.plus({ months: 1 });
    if (next <= maxMonth) {
      if (fullcalendar) {
        const newMonth = next.toFormat('yyyy-MM');
        handleMonthChangeFullCalendar(newMonth);
      } else {
        setSelectedMonth(next.toFormat('yyyy-MM'));
      }
    }
  };

  return {
    selectedMonth,
    setSelectedMonth,
    calendarRef,
    handleMonthChange,
    handleMonthChangeFullCalendar,
    handlePrevMonth,
    handleNextMonth,
    isPrevDisabled,
    isNextDisabled,
    validRange,
    getNowMonth,
  };
}
