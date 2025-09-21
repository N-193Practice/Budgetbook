import { useContext, type JSX } from 'react';
import PlusCircle from '../../../assets/PlusCircle.svg';
import { RegisterBudgetbookContext } from '../../../providers/RegisterBudgetbookProvider';

/**
 * 追加作成ボタン
 * @returns { JSX.Element } 追加作成ボタン
 */

const AddButton = (): JSX.Element => {
  const { registerPageDispach } = useContext(RegisterBudgetbookContext);
  /**
   * dispachをつかって登録項目を追加する関数
   * @returns { void } 何も返さない
   */
  const addRegister = (): void => {
    registerPageDispach({
      type: 'addRegister',
    });
  };

  return (
    <button
      onClick={() => addRegister()}
      className="cursor-pointer bg-yellow rounded-lg leading-0 flex items-center ps-[clamp(10px,4.5333vw,34px)] sm:ps-[clamp(10px,1.875vw,36px)] pe-[clamp(20px,8vw,60px)] sm:pe-[clamp(10px,2.083vw,40px)] py-[clamp(6px,0.625vw,1.11vh)]"
    >
      <div className="w-[clamp(10px,3.33vw,25px)] sm:w-[clamp(10px,1.3vw,25px)]">
        <img src={PlusCircle} alt="icon" aria-hidden="true" />
      </div>
      <span className="text-white text-[clamp(10px,2.133vw,16px)] sm:text-[clamp(8px,1.041vw,20px)] ms-[clamp(10px,4.8vw,36px)] sm:ms-[1em] font-semibold">
        追加作成
      </span>
    </button>
  );
};

export default AddButton;
