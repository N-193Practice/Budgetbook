import { useState, useEffect, type JSX } from 'react';
import { useEditBudgetbookContext } from '../../../hooks/useEditBudgetbookContext';
import EditBudgetbookForm from './EditBudgetbookForm';
import { useNavigate } from 'react-router';
import { NAVIGATE } from '../../../utils/navigate';
import { type budgetbookType } from 'shared';
import PageLabel from '../../../components/PageLabel';
import checkSession from '../../../utils/api/checkSession';
import getCategory from '../../../utils/api/getCategory';
import getBudgetbook from '../../../utils/api/getBudgetbook';

/**
 * カテゴリ型
 * @typedef {Object} categoryArrayProps
 * @property {number} category_id カテゴリID
 * @property {string} category カテゴリ名
 */
type categoryArrayProps = {
  category_id: number;
  category: string;
};

/**
 * EditBudgetbookコンポーネント
 * 家計簿データの編集を行うポップアップコンポーネント
 * @property {(boolean) => void} onClose 閉じる処理
 * @returns {JSX.Element} 編集フォームを含むポップアップ
 */
function EditBudgetbook({
  onClose,
}: {
  onClose: (isUpdate: boolean) => void;
}): JSX.Element | null {
  const { editData } = useEditBudgetbookContext();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState<budgetbookType[]>([]);
  const [incomeCategories, setIncomeCategories] = useState<
    categoryArrayProps[]
  >([]);
  const [expenseCategories, setExpenseCategories] = useState<
    categoryArrayProps[]
  >([]);

  /**
   * コンポーネントがマウントされたときにカテゴリデータを取得する
   * @returns {Promise<void>} カテゴリデータの取得完了
   * TODO: 実際のAPI呼び出しに置き換える
   */
  useEffect(() => {
    const fetchSession = async (): Promise<void> => {
      try {
        const checkSessionResult = await checkSession();
        switch (checkSessionResult.statusCode) {
          case 200:
            break;
          case 500:
            navigate(NAVIGATE.E01);
            return;
          case 401:
            navigate(NAVIGATE.U01);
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
    const fetchBudgetbook = async (id: number | undefined): Promise<void> => {
      const getBudgetbookResult = await getBudgetbook({ id: id });
      switch (getBudgetbookResult.statusCode) {
        case 200:
          setInitialData(getBudgetbookResult.budgetbook_array);
          break;
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 409:
          navigate(NAVIGATE.E02);
          return;
        default:
          throw new Error();
      }
    };
    const fetchCategories = async (): Promise<void> => {
      const getCategoryResult = await getCategory();
      switch (getCategoryResult.statusCode) {
        case 200:
          setIncomeCategories(getCategoryResult.income_category_list || []);
          setExpenseCategories(getCategoryResult.expense_category_list || []);
          break;
        case 500:
          navigate(NAVIGATE.E01);
          return;
        default:
          throw new Error();
      }
    };
    fetchSession();
    fetchBudgetbook(editData ? editData : undefined);
    fetchCategories();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (initialData.length === 0) return null;

  return (
    <div className="bg-white shadow-2xl w-full max-w-[clamp(340px,90vw,700px)] sm:max-w-[clamp(400px,40vw,800px)]">
      <div className="w-full mb-[clamp(1vh,5.6vw,3.15vh)] sm:mb-[clamp(1vh,1.718vw,3.055vh)] mt-[clamp(2.4vh,11.2vw,6.3vh)] sm:mt-[clamp(2.4vh,3.49vw,6.203vh)]">
        <PageLabel>編集</PageLabel>
      </div>
      <EditBudgetbookForm
        initialData={initialData}
        onClose={onClose}
        incomeCategories={incomeCategories}
        expenseCategories={expenseCategories}
      />
    </div>
  );
}

export default EditBudgetbook;
