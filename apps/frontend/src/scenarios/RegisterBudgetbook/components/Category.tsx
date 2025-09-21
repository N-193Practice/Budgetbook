import { useContext, type JSX } from 'react';
import { RegisterBudgetbookContext } from '../../../providers/RegisterBudgetbookProvider';
/**
 * typeについて
 * @typedef { Object } TypeProp
 * @property { string } keyprop 親コンポーネントでmap関数で使っているkeyの値
 * @property { number } type 種別ID
 */
type TypeProp = {
  type: number;
  keyprop: string;
};

/**
 * カテゴリプルダウン
 * @param { number } type 種別ID
 * @param { string } keyprop 親コンポーネントでmap関数で使っているkeyの値
 * @returns { JSX.Element } カテゴリプルダウン
 */
function Category({ type, keyprop }: TypeProp): JSX.Element {
  const { registerPageState } = useContext(RegisterBudgetbookContext);
  const categoryArray =
    type === 0
      ? registerPageState.incomeCategory
      : registerPageState.expenseCategory;
  return (
    <div className="col-[1/2] row-[2/3] sm:ms-[clamp(10px,1.3vw,25px)] sm:flex sm:items-center">
      <select
        className={`border ${
          type == 0 ? 'border-blue' : 'border-red'
        } px-[0.3em] py-[0.3em] sm:py-0 sm:px-[clamp(3px,0.57vw,11px)] sm:h-[clamp(1vh,2.083vw,3.7vh)] text-[clamp(14px,2.13vw,16px)] sm:text-[clamp(8px,1.041vw,20px)] w-full sm:w-[clamp(60px,10.4167vw,200px)]`}
        name={`${keyprop}_category`}
      >
        {categoryArray.map((cat) => {
          return (
            <option key={cat.category_id} value={cat.category_id}>
              {cat.category}
            </option>
          );
        })}
      </select>
    </div>
  );
}

export default Category;
