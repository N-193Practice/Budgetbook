import type { JSX } from 'react';
import type { PieChartDataType } from '../../../utils/type/PieChartDataType';
/**
 * カテゴリ内訳-カテゴリ詳細コンポーネント
 * @returns { JSX.Element } カテゴリ詳細
 * @param { Array } props カテゴリ詳細データ
 */
function CategoryDetailItem({
  props,
}: {
  props: PieChartDataType;
}): JSX.Element {
  return (
    <li className="flex items-center rounded-full border border-gray-dark justify-between py-[clamp(5px,1.6vw,12px)] sm:py-[clamp(0.1vh,0.31vw,0.55vh)] ps-[clamp(10px,3.333vw,25px)] sm:ps-[clamp(5px,1.25vw,2.22vh)] pe-[clamp(12px,4vw,30px)] sm:pe-[clamp(20px,3.8vw,73px)] sm:max-h-full">
      <div className="flex items-center gap-[0.5em]">
        <div
          style={{ backgroundColor: `${props.color}` }}
          className="w-[clamp(10px,4vw,30px)] sm:w-[clamp(16px,1.25vw,2.22vh)] h-[clamp(10px,4vw,30px)] sm:h-[clamp(16px,1.25vw,2.22vh)] rounded-full"
        ></div>
        <span className="text-[clamp(8px,2.66vw,20px)] sm:text-[clamp(14px,1.041vw,1.852vh)] leading-none">
          {props.name}
        </span>
      </div>
      <div className="text-[clamp(8px,2.66vw,20px)] sm:text-[clamp(14px,1.041vw,1.852vh)] leading-none">
        {props.value.toLocaleString('ja-JP')}
        <span className="ms-[0.2em]">円</span>
      </div>
    </li>
  );
}
export default CategoryDetailItem;
