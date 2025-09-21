import { useState, useEffect, type JSX, useContext } from 'react';
import Type from './Type';
import OccurredDate from './OccurredDate';
import Category from './Category';
import Amount from './Amount';
import Comment from './Comment';
import DeleteIconButton from './DeleteIconButton';
import { RegisterBudgetbookContext } from '../../../providers/RegisterBudgetbookProvider';

/**
 * 登録項目コンポーネント
 * @param { string } keyprop 親コンポーネントでmap関数で使っているkeyの値
 * @returns {JSX.Element} 登録項目
 */

function RegisterBudgetbookListItem({
  keyprop,
}: {
  keyprop: string;
}): JSX.Element {
  const [type, setType] = useState<number>(1);
  const [amountCheck, setAmountCheck] = useState<boolean>(true);
  const [commentCheck, setCommentCheck] = useState<boolean>(false);
  const [occurredDateCheck, setOccurredDateCheck] = useState<boolean>(false);
  const { registerPageDispach } = useContext(RegisterBudgetbookContext);
  useEffect(() => {
    if (
      amountCheck === true ||
      commentCheck === true ||
      occurredDateCheck === true
    ) {
      registerPageDispach({
        type: 'setDisabled',
        payload: { subject: { key: keyprop, disabled: true } },
      });
    } else {
      registerPageDispach({
        type: 'setDisabled',
        payload: { subject: { key: keyprop, disabled: false } },
      });
    }
  }, [
    amountCheck,
    commentCheck,
    keyprop,
    occurredDateCheck,
    registerPageDispach,
  ]);
  /**
   * Dispachを使った登録項目削除関数
   * @param { string } keyprop 親コンポーネントのmap関数で使用しているkeyの値
   * @returns { void } 何も返さない
   */
  const deleteRegisterItemHander = (keyprop: string): void => {
    registerPageDispach({
      type: 'removeRegister',
      payload: { subject: { key: keyprop } },
    });
  };
  return (
    <div
      className={`border ${
        type == 0 ? 'border-blue' : 'border-red'
      } rounded-2xl sm:rounded-3xl grid grid-cols-[1fr_1fr_auto] grid-rows-[auto_auto_auto] gap-y-[clamp(1vh,4vw,2.407vh)] sm:gap-y-0 gap-x-[clamp(10px,2.66vw,20px)] sm:gap-x-0 sm:flex sm:items-center ps-[clamp(8px,3.066vw,23px)] sm:ps-[clamp(20px,3.645vw,70px)] pe-[clamp(6px,3.33vw,25px)] sm:pe-[clamp(10px,2.604vw,50px)] py-[clamp(1vh,3.73vw,2.1vh)] sm:py-[clamp(10px,1.5625vw,2.777vh)] w-auto`}
    >
      <Type type={type} setType={setType} keyprop={keyprop} />
      <OccurredDate
        type={type}
        keyprop={keyprop}
        setOccurredDateCheck={setOccurredDateCheck}
      />
      <Category
        type={type}
        keyprop={keyprop}
        key={`${keyprop}_category_${type}`}
      />
      <Amount type={type} keyprop={keyprop} setAmountCheck={setAmountCheck} />
      <Comment
        type={type}
        keyprop={keyprop}
        setCommentCheck={setCommentCheck}
      />
      <DeleteIconButton onClick={() => deleteRegisterItemHander(keyprop)} />
    </div>
  );
}

export default RegisterBudgetbookListItem;
