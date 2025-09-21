import { type JSX } from 'react';

import PageLabel from '../../components/PageLabel';
import AddButton from './components/AddButton';
import RegisterBudgetbookForm from './components/RegisterBudgetbookForm';
import { RegisterBudgetbookProvider } from '../../providers/RegisterBudgetbookProvider';

/**
 * 家計簿新規登録画面
 * @returns { JSX.Element } 家計簿新規登録画面
 */

function RegisterBudgetbook(): JSX.Element {
  return (
    <RegisterBudgetbookProvider>
      <div className="grid grid-rows-[auto_auto_1fr] h-full pt-[clamp(3.4vh,7.46vw,4.198vh)] sm:pt-[clamp(2vh,2.916vw,5.185vh)] mx-[clamp(2px,2.8vw,21px)] sm:mx-0">
        <PageLabel>新規登録</PageLabel>
        <div className="sm:max-w-[clamp(400px,78.125vw,1500px)] mb-[clamp(1vh,4.533vw,2.548vh)] sm:mb-[clamp(0.5vh,0.833vw,1.4814vh)] w-full mx-auto">
          <div className="size-fit ms-auto">
            <AddButton />
          </div>
        </div>
        <div className="sm:max-w-[clamp(400px,78.125vw,1500px)] overflow-hidden w-full mx-auto">
          <RegisterBudgetbookForm />
        </div>
      </div>
    </RegisterBudgetbookProvider>
  );
}
export default RegisterBudgetbook;
