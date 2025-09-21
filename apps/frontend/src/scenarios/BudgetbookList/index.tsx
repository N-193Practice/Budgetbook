import { useState, useEffect, useRef, type JSX } from 'react';
import { type MonthContextType } from '../../providers/MonthContextProvider';
import { type budgetbookType } from 'shared';
import { useLocation, useNavigate } from 'react-router';
import { useMonthContext } from '../../hooks/useMonthContext';
import { useMonthSelector } from '../../hooks/useMonthSelector';
import { DateTime } from 'luxon';
import { formatLabel } from '../../utils/formatLabel';
import { downloadBudgetbookCsv } from '../../utils/downloadCsv';
import { type BudgetbookCsvItemType } from '../../utils/type/BudgetbookCsvItemType';
import { NAVIGATE } from '../../utils/navigate';
import DateSelector from '../../components/DateSelector';
import BudgetbookListDetail from './components/BudgetbookListDetail';
import DeleteMessage from './components/DeleteMessage';
import Popup from '../../components/Popup';
import PageLabel from '../../components/PageLabel';
import DownloadButton from './components/DownloadButton';
import SubmitButton from '../../components/SubmitButton';
import CancelButton from '../../components/CancelButton';
import IncomeButton from '../../components/IncomeButton';
import ExpenseButton from '../../components/ExpenseButton';
import DownloadMessage from './components/DownloadMessage';
import CategoryPullDown from './components/CategoryPullDown';
import EditBudgetbook from './components/EditBudgetbook';
import { EditBudgetbookProvider } from '../../providers/EditBudgetbookProvider';
import checkSession from '../../utils/api/checkSession';
import getBudgetbook from '../../utils/api/getBudgetbook';
import getCategory from '../../utils/api/getCategory';
import handleDeleteBudgetbook from '../../utils/api/handleDeleteBudgetbook';

/**
 * @typedef { Object } categoryArrayProps
 * @property { number } category_id カテゴリID
 * @property { string } category カテゴリ名
 */
type categoryArrayProps = {
  category_id: number;
  category: string;
};

/**
 * 家計簿詳細一覧画面
 * @returns {JSX.Element} 家計簿詳細一覧画面
 */
function BudgetbookList(): JSX.Element {
  const navigate = useNavigate();
  const [viewType, setViewType] = useState<'income' | 'expense'>('expense');
  const [isDeletePopup, setIsDeletePopup] = useState<boolean>(false);
  const [isDownloadPopup, setIsDownloadPopup] = useState<boolean>(false);
  const isStrictMode = useRef(true);
  const isFirstLoad = useRef(true);
  const [downloadButtonDisable, setDownloadButtonDisable] =
    useState<boolean>(true);
  const [incomeBudgetbookArray, setIncomeBudgetbookArray] = useState<
    budgetbookType[]
  >([]);
  const [expenseBudgetbookArray, setExpenseBudgetbookArray] = useState<
    budgetbookType[]
  >([]);
  const [incomeCategories, setIncomeCategories] = useState<
    categoryArrayProps[]
  >([]);
  const [expenseCategories, setExpenseCategories] = useState<
    categoryArrayProps[]
  >([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [editPopup, setEditPopup] = useState<boolean>(false);
  const [targetIds, setTargetIds] = useState<number[]>([]);
  /**
   * APIから家計簿データを取得する関数
   * ステータスコード200であればステートに家計簿データを渡す。それ以外はエラーページに遷移する
   * @param { string } date 年月 yyyy-mm形式
   * @return {Promise<void>} 何も返さない
   */
  const getBudgetbookData = async (date: string): Promise<void> => {
    try {
      const getBudgetbookResult = await getBudgetbook({ date: date });
      switch (getBudgetbookResult.statusCode) {
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 409:
          navigate(NAVIGATE.E02);
          return;
        case 200:
          if (getBudgetbookResult.budgetbook_array.length > 0) {
            setDownloadButtonDisable(false);
            setIncomeBudgetbookArray(
              getBudgetbookResult.budgetbook_array.filter((d) => d.type_id == 0)
            );
            setExpenseBudgetbookArray(
              getBudgetbookResult.budgetbook_array.filter((d) => d.type_id == 1)
            );
          } else {
            setDownloadButtonDisable(true);
            setIncomeBudgetbookArray([]);
            setExpenseBudgetbookArray([]);
          }
          break;
        default:
          throw new Error();
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      navigate(NAVIGATE.E01);
    }
  };
  /**
   * APIからカテゴリ情報を取得する関数
   * ステータスコード200ならviewTypeの状態をもとにステートにカテゴリ情報を渡す
   * @returns { Promise<void> }何も返さない
   */
  const getCategoryData = async (): Promise<void> => {
    try {
      const getCategoryResult = await getCategory();
      switch (getCategoryResult.statusCode) {
        case 200:
          setIncomeCategories(getCategoryResult.income_category_list);
          setExpenseCategories(getCategoryResult.expense_category_list);
          return;
        case 500:
          navigate(NAVIGATE.E01);
          return;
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
   * 年月の初期設定
   * 新規登録ページからlocation.stateが渡されていなければ今日をyyyy-mmの形式でselectedMonthに渡す
   * 初期表示useEffectでselectedMonthの値を初期化する。
   */
  const location = useLocation();
  const RegisterLocationState = location.state as boolean | undefined | null;
  const { selectedContextMonth, setSelectedContextMonth }: MonthContextType =
    useMonthContext();
  const defaultMonth = RegisterLocationState
    ? selectedContextMonth
    : DateTime.now().startOf('month').toFormat('yyyy-MM');

  const {
    selectedMonth,
    setSelectedMonth,
    handleMonthChangeFullCalendar,
    handlePrevMonth,
    handleNextMonth,
    isPrevDisabled,
    isNextDisabled,
  } = useMonthSelector(defaultMonth, 'fullcalendar');

  /**
   * 月変更時の処理
   * isFirstLoadで処理をするか判断する
   * 家計簿情報取得と保持する年月の保存をおこなう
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
    getBudgetbookData(selectedMonth);
    setSelectedContextMonth(selectedMonth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMonth, setSelectedContextMonth]);

  /**
   * 初期状態の処理
   * isFirstLoadで初期状態の処理をするか判断する
   * 家計簿情報とカテゴリを取得する
   */
  useEffect(() => {
    if (isStrictMode.current) {
      isStrictMode.current = false;
      return;
    }
    if (isFirstLoad.current) {
      setSelectedMonth(defaultMonth);
      getBudgetbookData(selectedMonth);
      getCategoryData();
      isFirstLoad.current = false;
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //収入・支出の状態が変わるとチェックボックスを初期化する
  useEffect(() => {
    setTargetIds([]);
  }, [viewType]);

  /**
   * CSVダウンロード処理
   * @returns {void} 返り値なし
   * @description
   * 家計簿データをCSV形式でダウンロードする処理を実装。
   */
  const handleDownload = async (): Promise<void> => {
    try {
      const res = await getBudgetbook({ date: selectedMonth });

      switch (res.statusCode) {
        case 200: {
          const allData = res.budgetbook_array || [];
          // budgetbookTypeからBudgetbookCsvItemTypeに変換
          const csvData: BudgetbookCsvItemType[] = allData.map((item) => ({
            occurred_date: item.occurred_date,
            type_id: item.type_id,
            category: item.category || '', // undefinedの場合は空文字に変換
            amount: item.amount,
            comment: item.comment,
          }));
          downloadBudgetbookCsv(csvData, selectedMonth, (): void =>
            setIsDownloadPopup(false)
          );
          break;
        }
        case 409:
          navigate(NAVIGATE.E02);
          return;
        case 500:
          navigate(NAVIGATE.E01);
          return;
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
   * カテゴリIDに基づいて家計簿データをフィルタリングする関数
   * @param { number | string | null } categoryId カテゴリプルダウンのカテゴリID
   * @param { budgetbookType[] } budgetbookArray フィルタリングしたい家計簿データ
   * @returns {budgetbookType[]} フィルタリングした家計簿データ
   **/
  const filteredBudgetbook = (
    categoryId: number | string | null,
    budgetbookArray: budgetbookType[]
  ): budgetbookType[] => {
    if (categoryId !== null) {
      return budgetbookArray.filter(
        (item) =>
          item.category_id === Number(categoryId) &&
          (viewType === 'income' ? item.type_id === 0 : item.type_id === 1)
      );
    } else {
      return budgetbookArray.filter((item) =>
        viewType === 'income' ? item.type_id === 0 : item.type_id === 1
      );
    }
  };
  /**
   * 選択されたカテゴリIDに基づいて家計簿データをフィルタリング
   * @returns {budgetBookArrayProps[]}
   **/
  const filteredBudgetbookArray =
    viewType === 'income'
      ? filteredBudgetbook(selectedCategoryId, incomeBudgetbookArray)
      : filteredBudgetbook(selectedCategoryId, expenseBudgetbookArray);

  /**
   * チェックボックスにチェックが入っている家計簿データの削除をする
   * @returns { Promise<void> } 実行のみ行う
   **/
  const handleDelete = async (): Promise<void> => {
    if (targetIds.length === 0) {
      setIsDeletePopup(false);
      return;
    }

    try {
      await checkSessionhandler();
      const deleteResult = await handleDeleteBudgetbook(targetIds);
      switch (deleteResult.statusCode) {
        case 200:
          await getBudgetbookData(selectedMonth);
          setTargetIds([]);
          setIsDeletePopup(false);
          break;
        case 401:
          navigate(NAVIGATE.U01);
          break;
        case 500:
          navigate(NAVIGATE.E01);
          break;
        default:
          throw new Error();
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      navigate(NAVIGATE.E01);
    }
  };

  return (
    <EditBudgetbookProvider>
      <div className="pt-[clamp(10px,3.2vw,24px)] sm:pt-[clamp(12px,1.5625vw,2.7vh)] sm:pb-[clamp(20px,6.26vw,4.35vh)] max-w-[1524px] mx-auto grid grid-rows-[auto_auto_1fr] h-full">
        <div className="relative">
          <div className="flex justify-center items-center mb-[clamp(6px,2.66vw,20px)] sm:mb-[clamp(8px,1.0416vw,20px)]">
            <DateSelector
              selectedMonth={selectedMonth}
              onChange={handleMonthChangeFullCalendar}
              onPrev={handlePrevMonth}
              onNext={handleNextMonth}
              isPrevDisabled={isPrevDisabled}
              isNextDisabled={isNextDisabled}
            />
          </div>
          <div className="w-max mx-auto mb-[clamp(8px,3.66vw,23px)] sm:absolute sm:left-auto sm:right-[3%] sm:top-[50%] sm:translate-y-[-50%]">
            <DownloadButton
              disabled={downloadButtonDisable}
              onClick={() => setIsDownloadPopup(true)}
            />
          </div>
          <div className="max-w-[clamp(200px,73vw,457px)] sm:max-w-[clamp(150px,26vw,500px)] mx-auto h-[clamp(16px,8vw,4.97vh)] sm:h-[clamp(20px,3.125vw,5.55vh)] mb-[clamp(8px,2.66vw,20px)] sm:mb-[clamp(10px,1.041vw,1.85vh)] flex">
            <ExpenseButton
              isActive={viewType === 'expense'}
              onClick={() => {
                setViewType('expense');
                setSelectedCategoryId(null);
              }}
            />
            <IncomeButton
              isActive={viewType === 'income'}
              onClick={() => {
                setViewType('income');
                setSelectedCategoryId(null);
              }}
            />
          </div>
        </div>
        <div>
          <div className="mb-[clamp(8px,2.66vw,20px)] sm:mb-[clamp(10px,1.146vw,22px)]">
            <PageLabel>家計簿詳細一覧</PageLabel>
          </div>
          <div className="w-full max-w-fit sm:max-w-[clamp(100px,12vw,229px)] mx-auto mb-[clamp(10px,3.066vw,23px)] sm:mb-[clamp(2vh,3.645vw,6.48vh)]">
            <CategoryPullDown
              categoryArray={
                viewType === 'income' ? incomeCategories : expenseCategories
              }
              onChange={(categoryId) => {
                setSelectedCategoryId(categoryId === -1 ? null : categoryId);
              }}
            />
          </div>
        </div>
        <BudgetbookListDetail
          data={filteredBudgetbookArray}
          setPopupState={setIsDeletePopup}
          selectedMonth={selectedMonth}
          setEditPopup={setEditPopup}
          setTargetIds={setTargetIds}
          targetIds={targetIds}
        />
      </div>
      {isDeletePopup && (
        <Popup>
          <div className="font-family bg-white w-full max-w-[clamp(200px,69.9vw,524px)] sm:max-w-[clamp(280px,38.88vw,737px)] pt-[clamp(16px,6.266vw,47px)] sm:pt-[clamp(18px,2.865vw,55px)] pb-[clamp(18px,7.6vw,57px)] sm:pb-[clamp(36px,4.53vw,87px)]">
            <DeleteMessage />
            <div className="flex justify-center gap-x-[clamp(8px,4.533vw,34px)] sm:gap-x-[clamp(18px,2.605vw,50px)]">
              <SubmitButton
                bgcolor="bg-red"
                disabled={false}
                onClick={handleDelete}
              >
                削除
              </SubmitButton>
              <CancelButton
                bordercolor="border-red"
                textcolor="text-red"
                onClick={() => {
                  setIsDeletePopup(false);
                  setTargetIds([]);
                }}
              >
                キャンセル
              </CancelButton>
            </div>
          </div>
        </Popup>
      )}
      {/* ダウンロードポップアップ */}
      {isDownloadPopup && (
        <Popup>
          <div className="font-family bg-white w-full max-w-[clamp(200px,69.9vw,524px)] sm:max-w-[clamp(280px,38.88vw,737px)] pt-[clamp(16px,6.266vw,47px)] sm:pt-[clamp(18px,2.865vw,55px)] pb-[clamp(18px,7.6vw,57px)] sm:pb-[clamp(36px,4.53vw,87px)]">
            <DownloadMessage month={formatLabel(selectedMonth)} />
            <div className="flex justify-center gap-x-[clamp(8px,4.533vw,34px)] sm:gap-x-[clamp(18px,2.605vw,50px)]">
              <SubmitButton
                bgcolor="bg-yellow"
                disabled={false}
                onClick={handleDownload}
              >
                出力
              </SubmitButton>
              <CancelButton
                bordercolor="border-yellow"
                textcolor="text-yellow"
                onClick={() => setIsDownloadPopup(false)}
              >
                キャンセル
              </CancelButton>
            </div>
          </div>
        </Popup>
      )}
      {/* 編集ポップアップ */}
      {editPopup && (
        <Popup>
          <EditBudgetbook
            onClose={(isUpdate: boolean) => {
              setEditPopup(false);
              if (isUpdate) {
                getBudgetbookData(selectedMonth);
              }
            }}
          />
        </Popup>
      )}
    </EditBudgetbookProvider>
  );
}
export default BudgetbookList;
