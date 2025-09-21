import React, { type JSX } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import '@fullcalendar/core/locales/ja';
import { type EventInput } from '@fullcalendar/core';
import './Calendar.css';

/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } CalendarProps
 * @property { React.RefObject<FullCalendar | null> } calendarRef - FullCalendar
 * @property { string } selectedMonth - 選択されている月（フォーマット: 'yyyy-MM'）
 * @property { { start: string; end: string } } validRange - カレンダーの有効範囲
 * @property { EventInput[] } events - カレンダーに表示するイベントのリスト
 */

type CalendarProps = {
  calendarRef: React.RefObject<FullCalendar | null>;
  selectedMonth: string;
  validRange: { start: string; end: string };
  events: EventInput[];
};

/**
 * 家計情報をカレンダー形式で表示するコンポーネント
 * @param {React.RefObject<FullCalendar>} calendarRef - FullCalendar の ref
 * @param {string} selectedMonth - 選択されている年月（'yyyy-MM' 形式）
 * @param {{start: string, end: string}} validRange - カレンダーの表示可能範囲
 * @param {EventInput[]} events - カレンダーに表示するイベントのリスト
 * @returns {JSX.Element} FullCalendar を用いたカレンダーコンポーネント
 */
function Calendar({
  calendarRef,
  selectedMonth,
  validRange,
  events,
}: CalendarProps): JSX.Element {
  return (
    <FullCalendar
      plugins={[dayGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      locale="ja"
      initialDate={`${selectedMonth}-01`}
      headerToolbar={false}
      validRange={validRange}
      ref={calendarRef}
      events={events}
      height="100%"
      eventOrder="extendedProps.type"
      eventDidMount={(info) => {
        const isIncome = info.event.extendedProps.type === 'income';
        const eventEl = info.el;

        eventEl.style.display = 'none';

        const dateStr = info.event.startStr;
        const dayCell = document.querySelector(
          `[data-date="${dateStr}"] .fc-daygrid-day-frame`
        ) as HTMLElement;

        if (dayCell) {
          const existingEvent = dayCell.querySelector(
            `.custom-${isIncome ? 'income' : 'expense'}-${dateStr}`
          );
          if (existingEvent) {
            return;
          }

          dayCell.style.position = 'relative';

          const customEvent = document.createElement('div');
          customEvent.className = `custom-${
            isIncome ? 'income' : 'expense'
          }-${dateStr}`;
          customEvent.textContent = info.event.title;
          customEvent.style.position = 'absolute';
          customEvent.style.textAlign = 'right';
          customEvent.style.left = '4px';
          customEvent.style.right = '4px';
          customEvent.style.fontSize = 'clamp(4px,0.5729vw, 11px) !important';
          customEvent.style.fontWeight = 'bold';
          customEvent.style.padding = '0';
          customEvent.style.zIndex = '15';
          customEvent.style.lineHeight = '1';

          if (isIncome) {
            customEvent.style.bottom = '1.3em';
            customEvent.style.color = '#689af8';
          } else {
            customEvent.style.bottom = '0.1em';
            customEvent.style.color = '#ff5436';
          }

          dayCell.appendChild(customEvent);
        }
      }}
    />
  );
}

export default Calendar;
