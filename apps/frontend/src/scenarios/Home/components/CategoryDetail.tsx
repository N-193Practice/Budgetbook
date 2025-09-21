import type { JSX } from 'react';
import CategoryDetailItem from './CategoryDetailItem';
import type { PieChartDataType } from '../../../utils/type/PieChartDataType';

/**
 * カテゴリ内訳
 * @returns {JSX.Element} カテゴリ内訳
 * @param { Array } category_arrays カテゴリ内訳の支出または収入データ
 */

function CategoryDetail({
  category_arrays,
}: {
  category_arrays: PieChartDataType[];
}): JSX.Element {
  const categoryData = category_arrays;
  return (
    <div className="grid grid-rows-[auto_1fr] max-w-[clamp(250px,87.46vw,656px)] sm:max-w-[clamp(400px,78.125vw,1500px)] w-full mx-auto h-full pb-[clamp(1vh,6.133vw,3.4482vh)] sm:pb-[clamp(0.4vh,0.83vw,1.481vh)] overflow-hidden">
      <h3 className="sm:ps-[2em] mb-[0.2em] sm:mb-[0.1em] text-[clamp(10px,3.2vw,24px)] sm:text-[clamp(16px,1.25vw,24px)] sm:text-left text-center font-semibold">
        カテゴリ内訳
      </h3>
      <div className="border border-primary rounded-3xl h-full sm:h-auto">
        <div className="h-[clamp(200px,67.46vw,38vh)] sm:h-full pt-[clamp(4px,1.733vw,13px)] pb-[clamp(4px,1.733vw,13px)] mx-auto w-[92%] sm:w-full overflow-y-auto sm:overflow-visible sm:pt-[clamp(8px,1.354vw,2.407vh)] sm:pb-[clamp(4px,0.625vw,1.11vh)]">
          {categoryData.length > 0 ? (
            <ul className="max-w-[clamp(175px,90vw,800px)] sm:max-w-[clamp(400px,67.7vw,1300px)] w-full h-full mx-auto flex flex-col sm:grid sm:grid-rows-4 sm:grid-cols-2 sm:gap-x-[clamp(10px,9.11vw,175px)] gap-y-[clamp(2px,1.4vw,0.9vh)] sm:gap-y-[clamp(2px,0.46vw,0.925vh)]">
              {categoryData.map((category) => {
                return (
                  <CategoryDetailItem key={category.name} props={category} />
                );
              })}
            </ul>
          ) : (
            <ul className="max-w-[clamp(175px,90vw,800px)] sm:max-w-[clamp(400px,67.7vw,1300px)] w-full h-full mx-auto flex flex-col justify-center sm:grid sm:grid-rows-4 sm:grid-cols-2 sm:gap-x-[clamp(10px,9.11vw,175px)] gap-y-[clamp(2px,1.4vw,0.9vh)] sm:gap-y-[clamp(2px,0.46vw,0.925vh)]">
              <li className="hidden sm:flex items-center rounded-full border border-[#8f8e8e00] justify-between sm:py-[clamp(0.1vh,0.31vw,0.55vh)] sm:max-h-full sm:col-[1/3]">
                <span className=" sm:h-[clamp(16px,1.25vw,2.22vh)] sm:text-[clamp(14px,1.041vw,1.852vh)] leading-none"></span>
              </li>
              <li className="flex items-center rounded-full border border-[#8f8e8e00] justify-center sm:py-[clamp(0.1vh,0.31vw,0.55vh)] sm:max-h-full sm:col-[1/3] row-span-2 ">
                <span className=" sm:h-[clamp(16px,1.25vw,2.22vh)] text-[clamp(8px,2.4vw,18px)] sm:text-[clamp(14px,1.041vw,1.852vh)] leading-none">
                  表示するデータがありません
                </span>
              </li>
              <li className="hidden sm:flex items-center rounded-full border border-[#8f8e8e00] justify-between sm:py-[clamp(0.1vh,0.31vw,0.55vh)] sm:max-h-full sm:col-[1/3]">
                <span className=" sm:h-[clamp(16px,1.25vw,2.22vh)] sm:text-[clamp(14px,1.041vw,1.852vh)] leading-none"></span>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
export default CategoryDetail;
