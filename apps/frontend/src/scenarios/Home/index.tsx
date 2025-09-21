import { useState, useEffect, type JSX, useRef } from 'react';
import { type EventInput } from '@fullcalendar/core';
import DateSelector from '../../components/DateSelector';
import Calendar from './components/Calendar';
import CategoryDetail from './components/CategoryDetail';
import BudgetPieChart from './components/BudgetPieChart';
import type { PieChartDataType } from '../../utils/type/PieChartDataType';
import ExpenseButton from '../../components/ExpenseButton';
import IncomeButton from '../../components/IncomeButton';
import Balance from './components/Balance';
import getDashboard from '../../utils/api/getDashboard';
import checkSession from '../../utils/api/checkSession';
import { transformToPieChartData } from '../../utils/transformToPieChartData';
import { useMonthSelector } from '../../hooks/useMonthSelector';
import { useNavigate } from 'react-router';
import { NAVIGATE } from '../../utils/navigate';
import type { CategoryArrays, DailySummary } from 'shared';
/**
 * ホームコンポーネント
 * @returns {JSX.Element} ホームコンポーネント
 * @description
 * カレンダーとグラフを表示する。日付選択機能もあり、月ごとのデータを表示。
 */
function Home(): JSX.Element {
  const {
    selectedMonth,
    calendarRef,
    handleMonthChangeFullCalendar,
    handlePrevMonth,
    handleNextMonth,
    isPrevDisabled,
    isNextDisabled,
    validRange,
  } = useMonthSelector('', 'fullcalendar');
  const isStrictMode = useRef(true);
  const isFirstLoad = useRef(true);
  const [events, setEvents] = useState<EventInput[]>([]);

  const initialcategoryArrays = {
    income_category_total_array: [],
    expense_category_total_array: [],
  };
  const categoryArrays = useRef<CategoryArrays>(initialcategoryArrays);
  const dailySummaryArray = useRef<DailySummary[] | null>(null);

  const [income, setIncomeData] = useState<PieChartDataType[]>([]);
  const [expense, setExpenseData] = useState<PieChartDataType[]>([]);
  const [viewType, setViewType] = useState<'income' | 'expense'>('expense');
  const monthlySummary = useRef<{
    income: number;
    expense: number;
    balance: number;
  } | null>(null);
  const navigate = useNavigate();

  /**
   * セッション確認をする関数
   * @returns { Promise<void> } 何も返さない
   */
  const checkSessionhandler = async (): Promise<void> => {
    try {
      const checkSessionResult = await checkSession();
      switch (checkSessionResult.statusCode) {
        case 401:
          navigate(NAVIGATE.U01);
          return;
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 200:
          break;
        default:
          throw new Error();
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      navigate(NAVIGATE.E01);
      return;
    }
  };

  /**
   * ダッシュボード情報取得をする関数
   * 取得後、円グラフ、カレンダー表示のためのデータの加工を行う
   */
  const getDashboardData = async (date: string): Promise<void> => {
    try {
      const getDashboardResult = await getDashboard(date);
      switch (getDashboardResult.statusCode) {
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 409:
          navigate(NAVIGATE.E02);
          return;
        case 200:
          categoryArrays.current = getDashboardResult.category_arrays;
          dailySummaryArray.current = getDashboardResult.daily_summary_array;
          monthlySummary.current = getDashboardResult.monthly_summary;
          processDataHandler();
          break;
        default:
          throw new Error();
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      navigate(NAVIGATE.E01);
      return;
    }
  };

  /**
   * 円グラフ、カレンダー表示のためのデータを加工する関数
   * @returns { Promise<void> } 何も返さない
   */
  const processDataHandler = async (): Promise<void> => {
    const categoryObject = Array.isArray(categoryArrays.current)
      ? categoryArrays.current[0]
      : categoryArrays.current;
    // 収入・支出データを変換して設定
    const incomeData = transformToPieChartData(
      categoryObject?.income_category_total_array ?? []
    );
    const expenseData = transformToPieChartData(
      categoryObject?.expense_category_total_array ?? []
    );
    setIncomeData(incomeData);
    setExpenseData(expenseData);
    // カレンダーイベントを生成
    if (dailySummaryArray.current) {
      const eventList = dailySummaryArray.current.flatMap((item) => {
        const date = item.occurred_date;
        const evts = [];

        if (item.income !== null) {
          evts.push({
            title: `${item.income.toLocaleString()}`,
            start: date,
            textColor: '#689af8',
            extendedProps: { type: 'income' },
          });
        }

        if (item.expense !== null) {
          evts.push({
            title: `${item.expense.toLocaleString()}`,
            start: date,
            textColor: '#ff5436',
            extendedProps: { type: 'expense' },
          });
        }
        return evts;
      });
      setEvents(eventList);
    }
  };
  /**
   * 月変更時の処理
   * 選択された月のデータを取得し、カテゴリデータ、収入・支出データ、カレンダーイベント、月次サマリーを設定する
   * isFirstLoadで初期表示の処理か、月変更時の処理かを判断する
   */
  useEffect(() => {
    if (isStrictMode.current) {
      isStrictMode.current = false;
      return;
    }
    if (isFirstLoad.current) {
      return;
    }
    checkSessionhandler();
    getDashboardData(selectedMonth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMonth]);
  /**
   * 初期状態の処理
   * データを取得し、カテゴリデータ、収入・支出データ、カレンダーイベント、月次サマリーを設定する
   * isFirstLoadで初期表示の処理か、月変更時の処理かを判断する
   */
  useEffect(() => {
    if (isStrictMode.current) {
      isStrictMode.current = false;
      return;
    }
    if (isFirstLoad.current) {
      getDashboardData(selectedMonth);
      isFirstLoad.current = false;
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid sm:grid-cols-[1fr_1fr] grid-cols-10 grid-rows-[auto_auto_auto_1fr] sm:grid-rows-[auto_2fr_auto_1fr] h-full w-full">
      {/* 支出収入切替ボタン */}
      <div className="col-[1/11] sm:col-[1/2] row-[2/3] sm:row-[1/2]">
        <div className="flex max-w-[clamp(200px,60.93vw,457px)] sm:max-w-[clamp(200px,16vw,310px)] h-[clamp(1.8vh,8vw,4.498vh)] sm:h-[clamp(3vh,2.3vw,4.074vh)] mx-auto mt-[clamp(1vh,4vw,2.24vh)] sm:mt-[clamp(1.25vh,2.7083vw,4.814vh)] mb-[clamp(1vh,4vw,2.24vh)] sm:mb-[clamp(1vh,4vw,2.24vh)]">
          <ExpenseButton
            isActive={viewType === 'expense'}
            onClick={() => setViewType('expense')}
          />
          <IncomeButton
            isActive={viewType === 'income'}
            onClick={() => setViewType('income')}
          />
        </div>
      </div>

      {/* 円グラフ */}
      <div className="col-[1/7] sm:col-[1/2] row-[3/4] sm:row-[2/3] sm:mb-[clamp(1vh,2.083vw,3.7vh)]">
        <BudgetPieChart data={viewType === 'income' ? income : expense} />
      </div>

      {/* 年月 */}
      <div className="col-[1/11] sm:col-[2/3] row-[1/2]">
        <div className="mt-[clamp(1vh,5.2vw,2.92vh)] sm:mt-[clamp(1.25vh,2.7083vw,4.814vh)] mx-auto">
          <DateSelector
            selectedMonth={selectedMonth}
            onChange={handleMonthChangeFullCalendar}
            onPrev={handlePrevMonth}
            onNext={handleNextMonth}
            isPrevDisabled={isPrevDisabled}
            isNextDisabled={isNextDisabled}
          />
        </div>
      </div>
      {/* カレンダー スマホ非表示) */}
      <div className="hidden sm:block sm:col-[2/3] sm:row-[2/3] mt-[clamp(2px,0.52vw,0.926vh)] mb-[clamp(1vh,2.083vw,3.7vh)]">
        <div className="overflow-hidden max-w-[clamp(200px,36.4584vw,700px)] h-full mx-auto">
          <Calendar
            calendarRef={calendarRef}
            selectedMonth={selectedMonth}
            validRange={validRange}
            events={events}
          />
        </div>
      </div>

      {/* 金額表示 */}
      <div className="col-[7/11] sm:col-[1/3] row-[3/4] sm:mb-[clamp(10px,1.25vw,2.22vh)]">
        <Balance
          income={monthlySummary.current?.income ?? 0}
          expense={monthlySummary.current?.expense ?? 0}
          balance={monthlySummary.current?.balance ?? 0}
        />
      </div>
      {/* カテゴリ内訳 */}
      <div className="col-[1/11] sm:col-[1/3] row-[4/5] h-full">
        <CategoryDetail
          category_arrays={viewType === 'income' ? income : expense}
        />
      </div>
    </div>
  );
}

export default Home;
