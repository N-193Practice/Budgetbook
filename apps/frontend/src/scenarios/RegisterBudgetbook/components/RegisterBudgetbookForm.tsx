import {
  useContext,
  useState,
  useEffect,
  type FormEvent,
  type JSX,
} from 'react';
import { Link, useNavigate } from 'react-router';
import RegisterBudgetbookListItem from './RegisterBudgetbookListItem';
import SubmitButton from '../../../components/SubmitButton';
import CancelButton from '../../../components/CancelButton';
import { RegisterBudgetbookContext } from '../../../providers/RegisterBudgetbookProvider';
import getCategory from '../../../utils/api/getCategory';
import checkSession from '../../../utils/api/checkSession';
import handleRegisterBudgetbook from '../../../utils/api/handleRegisterBudgetbook';
import { NAVIGATE } from '../../../utils/navigate';
import { type budgetbookType } from 'shared';

/**
 * typeについて
 * @typedef { Object } categoryArrayProps
 * @property { number } category_id カテゴリID
 * @property { string } category カテゴリ名
 */

/**
 * 登録フォームコンポーネント
 * @returns { JSX.Element } 登録フォーム
 */
function RegisterBudgetbookForm(): JSX.Element {
  const navigate = useNavigate();
  const { registerPageState, registerPageDispach } = useContext(
    RegisterBudgetbookContext
  );
  const [disabled, setDisabled] = useState<boolean>(false);
  const submitHander = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    try {
      e.preventDefault();
      const formdata = new FormData(e.target as HTMLFormElement);
      const registerArrayData = registerPageState.registerArrayData;
      const budgetbookArray: budgetbookType[] = [];

      // 各登録項目のデータを収集
      registerArrayData.forEach((d) => {
        const type = formdata.get(`${d.key}_type`) as string;
        const category = formdata.get(`${d.key}_category`) as string;
        const amount = formdata.get(`${d.key}_amount`) as string;
        const comment = formdata.get(`${d.key}_comment`) as string;
        const occurredDate = formdata.get(`${d.key}_date`) as string;

        if (type && category && amount && occurredDate) {
          const budgetbookItem = {
            type_id: Number(type),
            category_id: Number(category),
            amount: Number(amount),
            comment: comment || '',
            occurred_date: occurredDate,
          };
          budgetbookArray.push(budgetbookItem);
        }
      });
      /**
       * セッション確認
       */
      const checkSessionResult = await checkSession();
      switch (checkSessionResult.statusCode) {
        case 401:
          navigate(NAVIGATE.U01);
          return;
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 200:
          // BF-09呼び出す
          break;
        default:
          throw new Error();
      }

      /**
       * 登録処理
       */
      const handleRegisterResult = await handleRegisterBudgetbook(
        budgetbookArray
      );
      switch (handleRegisterResult.statusCode) {
        case 200:
          registerPageDispach({ type: 'resetRegisterArray' });
          navigate(NAVIGATE.B02, { state: true });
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
    } catch (error) {
      navigate(NAVIGATE.E01);
      return;
    }
  };

  /**
   * 登録項目初期化処理
   */
  useEffect(() => {
    registerPageDispach({ type: 'resetRegisterArray' });
  }, [registerPageDispach]);

  /**
   * BF-12カテゴリデータ取得処理
   * @return {Promise<void>} 何も返さない
   */
  useEffect(() => {
    const fetchCategories = async (): Promise<void> => {
      try {
        const response = await getCategory();
        switch (response.statusCode) {
          case 200:
            registerPageDispach({
              type: 'setCategories',
              payload: {
                incomeCategory: response.income_category_list,
                expenseCategory: response.expense_category_list,
              },
            });
            break;
          case 500:
            navigate(NAVIGATE.E01);
            break;
          default:
            throw new Error();
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        navigate(NAVIGATE.E01);
        return;
      }
    };

    fetchCategories();
  }, [registerPageDispach, navigate]);

  /**
   * 登録ボタン活性非活性切り替え処理
   */
  useEffect(() => {
    if (
      registerPageState.disabled == true ||
      registerPageState.registerArrayData.length <= 0
    ) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [
    registerPageState.disabled,
    registerPageState.registerArrayData,
    registerPageState.registerArrayData.length,
  ]);
  return (
    <form
      className="grid grid-rows-[1fr_auto] h-full"
      onSubmit={(e) => submitHander(e)}
    >
      <div className="border-2 border-primary overflow-hidden rounded-3xl pt-[clamp(2.3vh,6.93vw,3.9vh)] pb-[clamp(0.5vh,2.66vw,1.5vh)] sm:py-[clamp(2vh,2.656vw,4.72vh)] ps-[clamp(6px,2.133vw,16px)] pe-[clamp(10px,3.066vw,23px)] sm:ps-[clamp(20px,2.552vw,49px)] sm:pe-[clamp(2px,0.78vw,15px)] w-full h-full">
        <div className="overflow-y-auto h-full sm:pe-[clamp(2px,0.78vw,15px]">
          <div className="flex flex-col gap-y-[clamp(1vh,3.4vw,1.8vh)] sm:gap-y-[clamp(1vh,1.614vw,2.87vh)] w-[84vw] sm:w-[clamp(300px,72.7vw,1397px)]">
            {registerPageState.registerArrayData.map((d) => {
              return <RegisterBudgetbookListItem key={d.key} keyprop={d.key} />;
            })}
          </div>
        </div>
      </div>
      <div className="mt-[clamp(1.8vh,10.13vw,5.7vh)] mb-[clamp(3.8vh,17.2vw,9.67vh)] sm:my-[clamp(1vh,1.25vw,2.22vh)]">
        <div className="flex justify-center gap-x-[clamp(40px,6.614vw,127px)]">
          <SubmitButton disabled={disabled} bgcolor="bg-yellow">
            登録
          </SubmitButton>
          <Link
            to="/budgetbook-list"
            state={true}
            className="max-w-[clamp(50px,23.33vw,175px)] sm:max-w-[clamp(80px,9.114vw,175px)] w-full"
          >
            <CancelButton textcolor="text-yellow" bordercolor="border-yellow">
              キャンセル
            </CancelButton>
          </Link>
        </div>
      </div>
    </form>
  );
}
export default RegisterBudgetbookForm;
