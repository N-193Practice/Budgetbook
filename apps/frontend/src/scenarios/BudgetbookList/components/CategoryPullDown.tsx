import { type JSX } from 'react';
import { type CategoryData } from 'shared';

/**
 * CategoryPullDownコンポーネントのprops型
 * @typedef {Object} CategoryPullDownProps
 * @property {Category[]} categoryArray - プルダウンに表示するカテゴリリスト
 * @property {Budgetbook[]} budgetbookArray - 家計簿データ配列。カテゴリが存在しない場合はプルダウンをdisabledにします。
 * @property {(categoryId: number) => void} onChange - カテゴリ選択時に呼ばれるコールバック。選択されたカテゴリIDが引数で渡されます。
 */
type CategoryPullDownProps = {
  categoryArray: CategoryData[];
  onChange: (categoryId: number) => void;
};

/**
 * CategoryPullDown コンポーネント
 * 家計簿詳細一覧画面でカテゴリを選択するためのプルダウン（セレクトボックス）を表示します。
 *
 * @param {CategoryPullDownProps} props - コンポーネントのprops
 * @returns {JSX.Element} カテゴリ選択用プルダウン
 */
function CategoryPullDown({
  categoryArray,
  onChange,
}: CategoryPullDownProps): JSX.Element {
  return (
    <div>
      <select
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full border border-category-gray px-[clamp(4px,2.26vw,17px)] sm:px-[0.5em] py-[clamp(0.3vh,2vw,1.12vh)] sm:py-[0.1em] text-[clamp(12px,2.4vw,18px)] sm:text-[clamp(8px,1.25vw,24px)] bg-[#F8F8F8]`}
      >
        <option value="-1">カテゴリを選択</option>
        {categoryArray.map((cat) => (
          <option key={cat.category_id} value={cat.category_id}>
            {cat.category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryPullDown;
