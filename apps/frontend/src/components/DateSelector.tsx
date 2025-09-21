import { useState, useRef, useEffect, type JSX } from 'react';
import { DateTime } from 'luxon';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/solid';

/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } DateSelectorProps
 * @property { string } selectedMonth - 選択されている月（フォーマット: 'yyyy-MM'）
 * @property { (month: string) => void } onChange - 月が変更された時のコールバック関数
 */
type DateSelectorProps = {
  selectedMonth: string;
  onChange: (month: string) => void;
  onPrev: () => void;
  onNext: () => void;
  isPrevDisabled: boolean;
  isNextDisabled: boolean;
};

/**
 * 現在を基準に過去12ヶ月分の年月を 'yyyy-MM' 形式で生成する
 * @type {string[]}
 */
const months = [...Array(12)].map((_, i) =>
  DateTime.now()
    .minus({ months: 11 - i })
    .toFormat('yyyy-MM')
);

/**
 * 月選択用のドロップダウンコンポーネント
 * @param {string} selectedMonth - 選択されている年月（フォーマット: 'yyyy-MM'）
 * @param {(month: string) => void} onChange - 月が選択された時に呼び出されるコールバック
 * @returns {JSX.Element} 月選択ドロップダウン
 */
function DateSelector({
  selectedMonth,
  onChange,
  onPrev,
  onNext,
  isPrevDisabled,
  isNextDisabled,
}: DateSelectorProps): JSX.Element {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const toggle = () => setOpen(!open);

  /**
   * 'yyyy-MM'形式の文字列を「YYYY年MM月」形式に変換する
   * @param {string} ym - 変換対象の年月文字列（例: '2025-06'）
   * @returns {string} 表示用の年月（例: '2025年06月'）
   */
  const formatLabel = (ym: string): string => {
    const [y, m] = ym.split('-');
    return `${y}年${m}月`;
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="flex items-center justify-center gap-2 sm:gap-4"
    >
      <button
        onClick={onPrev}
        className="flex items-center justify-center p-0 disabled:opacity-30"
        aria-label="前の月"
        disabled={isPrevDisabled}
        type="button"
      >
        <ChevronLeftIcon className="w-6 h-6" />
      </button>
      <div className="relative inline-block">
        <button
          onClick={toggle}
          className="max-w-[200px] f-full py-[clamp(4px,1.33vw,10px)] sm:py-[clamp(5px,0.52vw,10px)] px-[clamp(5px,0.78vw,15px)] border border-gray-300 bg-white hover:bg-gray-100 flex items-center justify-center text-[clamp(8px,3.2vw,24px)] sm:text-[clamp(8px,1.25vw,24px)] font-medium shadow-sm"
          style={{ boxShadow: '0 1px 4px 0 rgba(0,0,0,0.03)' }}
        >
          {formatLabel(selectedMonth)}
          <ChevronDownIcon className=" w-3 h-3 sm:w-5 sm:h-5 ms-[clamp(5px,0.78vw,15px)] text-gray-500" />
        </button>
        {open && (
          <ul className="absolute left-0 right-0 mt-2 w-full bg-white border rounded shadow z-10 ">
            {months.map((month) => (
              <li
                key={month}
                className="text-[clamp(8px,2.4vw,18px)] sm:text-[clamp(8px,1.25vw,24px)]"
              >
                <button
                  onClick={() => {
                    onChange(month);
                    setOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2  hover:bg-gray-100"
                >
                  {formatLabel(month)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button
        onClick={onNext}
        className="flex items-center justify-center p-0 disabled:opacity-30"
        aria-label="次の月"
        disabled={isNextDisabled}
        type="button"
      >
        <ChevronRightIcon className="w-6 h-6" />
      </button>
    </div>
  );
}

export default DateSelector;
