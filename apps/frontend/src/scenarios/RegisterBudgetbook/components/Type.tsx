import type { JSX } from 'react';

/**
 * typeについて
 * @typedef { Object } Typeprop
 * @property { number } type 種別ID
 * @property { string } keyprop keyprop 親コンポーネントでmap関数で使っているkeyの値
 * @property { React.Dispatch<React.SetStateAction<number>> } setType useStateの第二引数
 */
type TypeProp = {
  type: number;
  keyprop: string;
  setType: React.Dispatch<React.SetStateAction<number>>;
};
/**
 * 種別プルダウン
 * @param { number } type 種別ID
 * @param { string } keyprop 親コンポーネントでmap関数で使っているkeyの値
 * @param { React.Dispatch<React.SetStateAction<number>> } setType useStateの第二引数
 * @returns {JSX.Element} 種別プルダウン
 */
function Type({ type, keyprop, setType }: TypeProp): JSX.Element {
  return (
    <div className="sm:flex sm:items-center col-[1/2] row-[1/2]">
      <select
        className={`border ${
          type == 0 ? 'border-blue' : 'border-red'
        } px-[0.3em] py-[0.3em] sm:py-0 sm:px-[clamp(3px,0.57vw,11px)] sm:h-[clamp(1vh,2.083vw,3.7vh)] text-[clamp(14px,2.13vw,16px)] sm:text-[clamp(8px,1.041vw,20px)] w-full sm:w-[clamp(40px,5.73vw,110px)]`}
        value={type}
        onChange={(e) => setType(Number(e.target.value))}
        name={`${keyprop}_type`}
      >
        <option value="0">収入</option>
        <option value="1">支出</option>
      </select>
    </div>
  );
}

export default Type;
