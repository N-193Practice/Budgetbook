import { type JSX, useState, useEffect } from 'react';
import ExpenseButton from '../../../components/ExpenseButton';
import IncomeButton from '../../../components/IncomeButton';
import SubmitButton from '../../../components/SubmitButton';
import CancelButton from '../../../components/CancelButton';
import { useMonthSelector } from '../../../hooks/useMonthSelector';
import { validateAmount, validateComment } from '../../../utils/validation';
import { type budgetbookType } from 'shared';
import { NAVIGATE } from '../../../utils/navigate';
import checkSession from '../../../utils/api/checkSession';
import handleEditBudgetbook from '../../../utils/api/handleEditBudgetbook';
import { useNavigate } from 'react-router';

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
 * EditBudgetbookFormコンポーネントのprops
 * @typedef {Object} EditBudgetbookFormProps
 * @property {budgetBookArrayProps} initialData 初期家計簿データ
 * @property {(boolean) => void} onClose 閉じる処理
 * @property {categoryArrayProps[]} incomeCategories 収入カテゴリ配列
 * @property {categoryArrayProps[]} expenseCategories 支出カテゴリ配列
 */
interface EditBudgetbookFormProps {
  initialData: unknown;
  onClose: (isUpdate: boolean) => void;
  incomeCategories: categoryArrayProps[];
  expenseCategories: categoryArrayProps[];
}

/**
 * 家計簿の編集フォームを表示し、編集・保存・キャンセル操作を提供するコンポーネント。
 * @param {Object} props - コンポーネントのprops
 * @param {budgetBookArrayProps} props.initialData - 編集対象の初期家計簿データ
 * @param {(boolean) => void}} props.onClose - フォームを閉じるコールバック関数
 * @param {(data: budgetBookArrayProps) => void} props.onSave - 編集内容を保存するコールバック関数
 * @param {categoryArrayProps[]} props.incomeCategories - 収入カテゴリの配列
 * @param {categoryArrayProps[]} props.expenseCategories - 支出カテゴリの配列
 *
 * @returns {JSX.Element} 編集フォームのReact要素
 */
function EditBudgetbookForm({
  initialData,
  onClose,
  incomeCategories,
  expenseCategories,
}: EditBudgetbookFormProps): JSX.Element {
  const navigate = useNavigate();
  const editData = initialData as budgetbookType;
  const [type, setType] = useState<'expense' | 'income'>(
    editData.type_id === 1 ? 'expense' : 'income'
  );
  const [date, setDate] = useState(editData.occurred_date);
  const [categoryId, setCategoryId] = useState<number | ''>(
    editData.category_id
  );
  const [amount, setAmount] = useState(editData.amount.toString());
  const [comment, setComment] = useState(editData.comment || '');
  const [amountError, setAmountError] = useState('');
  const [commentError, setCommentError] = useState('');
  const [isDiff, setIsDiff] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { validRange } = useMonthSelector(date.slice(0, 7));

  /**
   * 金額・備考のonBlurでバリデーション
   * @param {React.FocusEvent<HTMLInputElement>} e - フォーカスイベント
   * @returns {void}
   */
  const handleAmountBlur = (e: React.FocusEvent<HTMLInputElement>): void => {
    const value = e.target.value;
    if (value === '') {
      setAmountError('');
    } else {
      setAmountError(validateAmount(value));
    }
    setAmount(value);
  };
  const handleCommentBlur = (e: React.FocusEvent<HTMLInputElement>): void => {
    setCommentError(validateComment(e.target.value));
    setComment(e.target.value);
  };

  /**
   * 差分チェック関数
   * @returns {boolean} 差分がある場合はtrue、ない場合はfalse
   */
  const checkDiff = (): boolean => {
    return (
      (type === 'expense' ? 1 : 0) !== editData.type_id ||
      date !== editData.occurred_date ||
      categoryId !== editData.category_id ||
      amount !== editData.amount.toString() ||
      comment !== (editData.comment || '')
    );
  };

  /**
   * バリデーションと差分チェックをまとめて行う関数
   * @returns {void}
   */
  const validateAndCheckDiff = (): void => {
    const amountErr = validateAmount(amount);
    const commentErr = validateComment(comment);
    setAmountError(amountErr);
    setCommentError(commentErr);
    setHasError(!!amountErr || !!commentErr);
    setIsDiff(checkDiff());
  };

  /**
   * 入出金種別を切り替え、カテゴリIDをリセットまたは復元する
   * @param {"expense"|"income"} newType - 新しい種別
   */
  const handleTypeChange = (newType: 'expense' | 'income'): void => {
    setType(newType);
    setCategoryId('');
    validateAndCheckDiff();
  };

  /**
   * 現在の種別に応じたカテゴリリストを取得
   * @returns {categoryArrayProps[]} 現在の種別に対応するカテゴリ配列
   */
  const currentCategories =
    type === 'income' ? incomeCategories : expenseCategories;

  /**
   * フォーム送信時の処理
   * @param {React.FormEvent} e - フォームイベント
   * @return {Promise<void>} 何も返さない
   */
  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    try {
      e.preventDefault();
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
      const formdata = new FormData(e.target as HTMLFormElement);
      const id = editData.id;
      const type_id = type === 'income' ? 0 : 1;
      const category_id = Number(formdata.get('category_id'));
      const amount = Number(formdata.get('amount'));
      const comment = String(formdata.get('comment'));
      const occurred_date = String(formdata.get('occurred_date'));
      if (id == undefined || hasError) {
        onClose(false);
        return;
      }
      const handleEditBudgetbookResult = await handleEditBudgetbook(id, {
        type_id: type_id,
        category_id: category_id,
        amount: amount,
        comment: comment,
        occurred_date: occurred_date,
      });
      switch (handleEditBudgetbookResult.statusCode) {
        case 200:
          onClose(true);
          return;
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
   * フォームの入力値が変更されたときに差分チェックを行う
   * @returns {void}
   */
  useEffect(() => {
    setIsDiff(checkDiff());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, date, categoryId, amount, comment]);

  /** ボタン活性条件
   * コンポーネントの再レンダリングを用いて状態変化をする仕組み
   */
  const isButtonDisabled =
    !isDiff ||
    amount === '' ||
    !!amountError ||
    !!commentError ||
    categoryId === '' ||
    date === '';

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full mx-auto max-w-[400px] sm:max-w-[459px]"
    >
      <div className="flex mx-auto mb-[clamp(1.2vh,5.33vw,3vh)] sm:mb-[clamp(1vh,1.823vw,3.24vh)] w-[clamp(120px,53.3vw,400px)] sm:w-[clamp(160px,24vw,459px)] h-[clamp(1.2vh,6.66vw,3.75vh)] sm:h-[clamp(1vh,3.125vw,5.55vh)]">
        <ExpenseButton
          isActive={type === 'expense'}
          onClick={() => handleTypeChange('expense')}
          className="text-[clamp(0.3vh,6.66vw,1.5vh)] sm:text-[clamp(10px,1.25vw,24px)]"
        />
        <IncomeButton
          isActive={type === 'income'}
          onClick={() => handleTypeChange('income')}
          className="text-[clamp(0.3vh,6.66vw,1.5vh)] sm:text-[clamp(10px,1.25vw,24px)]"
        />
      </div>
      <div className="w-[clamp(120px,53.3vw,400px)] sm:w-[clamp(100px,18.23vw,350px)] mx-auto">
        <div className="mb-[clamp(1.2vh,5.33vw,3vh)] sm:mb-[clamp(1.4vh,2.083vw,3.704vh)]">
          <input
            type="date"
            required
            value={date}
            name="occurred_date"
            min={validRange.start}
            max={validRange.end}
            onChange={(e) => setDate(e.target.value)}
            className="w-full text-[clamp(14px,2.666vw,20px)] sm:text-[clamp(14px,0.9375vw,18px)] py-[clamp(0.4vh,2.066vw,1.162vh)] sm:py-[clamp(0.2vh,0.521vh,0.925vh)] ps-[clamp(10px,3.6vw,27px)] sm:ps-[clamp(10px,1.771vw,34px)] pe-[clamp(10px,3.3vw,24.75px)] sm:pe-[clamp(8px,1.25vw,24px)] border"
          />
        </div>
        <div className="relative mb-[clamp(1.2vh,5.33vw,3vh)] sm:mb-[clamp(1.4vh,2.083vw,3.704vh)] after:content-[''] after:w-[16px] sm:after:w-[24px] after:h-[16px] sm:after:h-[24px] after:bg-black after:[clip-path:polygon(10%_15%,50%_50%,90%_15%,90%_40%,50%_75%,10%_40%)] after:block after:absolute after:transform-[translateY(-40%)] after:top-[50%] after:right-[7%]">
          <select
            required
            value={categoryId}
            name="category_id"
            className="relative w-full appearance-none text-[clamp(14px,2.666vw,20px)] sm:text-[clamp(14px,0.9375vw,18px)] py-[clamp(0.4vh,2.066vw,1.162vh)] sm:py-[clamp(0.2vh,0.521vh,0.925vh)] ps-[clamp(10px,3.6vw,27px)] sm:ps-[clamp(10px,1.771vw,34px)] pe-[clamp(10px,3.3vw,24.75px)] sm:pe-[clamp(8px,1.25vw,24px)] border"
            onChange={(e) => {
              const value = e.target.value === '' ? '' : Number(e.target.value);
              setCategoryId(value);
            }}
          >
            <option value="">選択してください</option>
            {currentCategories.map((cat) => (
              <option key={cat.category_id} value={cat.category_id}>
                {cat.category}
              </option>
            ))}
          </select>
        </div>
        <div className="relative mb-[clamp(1.2vh,5.33vw,3vh)] sm:mb-[clamp(1.4vh,2.083vw,3.704vh)] after:leading-0 after:content-['円'] after:text-[clamp(14px,2.666vw,20px)] sm:after:text-[clamp(14px,0.9375vw,18px)] after:absolute after:top-[50%] after:right-[7.75%] sm:after:right-[8.5%]">
          <input
            required
            type="number"
            min="0"
            max="9999999"
            defaultValue={amount}
            name="amount"
            onBlur={(e) => handleAmountBlur(e)}
            className="w-full text-[clamp(14px,2.666vw,20px)] sm:text-[clamp(14px,0.9375vw,18px)] py-[clamp(0.4vh,2.066vw,1.162vh)] sm:py-[clamp(0.2vh,0.521vh,0.925vh)] ps-[clamp(10px,3.6vw,27px)] sm:ps-[clamp(10px,1.771vw,34px)] pe-[clamp(20px,6.66vw,50px)] sm:pe-[clamp(10px,2.5vw,48px)] border"
            placeholder="金額"
          />
          <span className="text-red-500 text-[clamp(8px,1.6vw,12px)] sm:text-[clamp(6px,0.625vw,12px)] absolute left-0 bottom-[-0.8em] sm:bottom-[-0.6em] leading-0">
            {amount !== '' && amountError}
          </span>
        </div>
        <div className="relative mb-[clamp(1.2vh,5.33vw,3vh)] sm:mb-[clamp(1.4vh,2.083vw,3.704vh)]">
          <input
            type="text"
            name="comment"
            defaultValue={comment}
            onBlur={(e) => handleCommentBlur(e)}
            className="w-full text-[clamp(14px,2.666vw,20px)] sm:text-[clamp(14px,0.9375vw,18px)] py-[clamp(0.4vh,2.066vw,1.162vh)] sm:py-[clamp(0.2vh,0.521vh,0.925vh)] ps-[clamp(10px,3.6vw,27px)] sm:ps-[clamp(10px,1.771vw,34px)] pe-[clamp(20px,6.66vw,50px)] sm:pe-[clamp(10px,2.5vw,48px)] border"
            placeholder="備考"
          />
          <span className="text-red-500 text-[clamp(8px,1.6vw,12px)] sm:text-[clamp(6px,0.625vw,12px)] absolute left-0 bottom-[-0.8em] sm:bottom-[-0.6em] leading-0">
            {commentError}
          </span>
        </div>
      </div>
      <div className="flex justify-between w-[clamp(120px,55.6vw,417px)] sm:w-[clamp(200px,22.13vw,425px)] mx-auto mt-[clamp(1.8vh,8.26vw,4.65vh)] sm:mt-[clamp(3.4vh,4.948vw,8.8vh)] mb-[clamp(1.8vh,10vw,5vh)] sm:mb-[clamp(3vh,6vw,10vh)]">
        <SubmitButton disabled={isButtonDisabled} bgcolor="bg-yellow">
          保存
        </SubmitButton>
        <CancelButton
          onClick={() => onClose(false)}
          textcolor="text-yellow"
          bordercolor="border-yellow"
        >
          キャンセル
        </CancelButton>
      </div>
    </form>
  );
}

export default EditBudgetbookForm;
