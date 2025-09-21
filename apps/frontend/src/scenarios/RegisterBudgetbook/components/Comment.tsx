import { useState, type JSX } from 'react';
import { validateComment } from '../../../utils/validation';
/**
 * typeについて
 * @typedef { Object } AmountProp
 * @property { number } type 種別ID
 * @property { string } keyprop 親コンポーネントでmap関数で使っているkeyの値
 * @property { React.Dispatch<React.SetStateAction<boolean>> } setCommentCheck useStateの第二引数
 */
type CommentProp = {
  type: number;
  keyprop: string;
  setCommentCheck: React.Dispatch<React.SetStateAction<boolean>>;
};

/**
 * 備考入力フォーム
 * @param { number } type 種別ID
 * @param { string } keyprop 親コンポーネントでmap関数で使っているkeyの値
 * @param { React.Dispatch<React.SetStateAction<boolean>> } setCommentCheck useStateの第二引数
 * @returns { JSX.Element } 備考入力フォーム
 */
function Comment({ type, keyprop, setCommentCheck }: CommentProp): JSX.Element {
  const [errorMessage, setErrorMessage] = useState<string>('');
  const validationCheckHandler = (value: string) => {
    const message = validateComment(value);
    if (message == '') {
      setCommentCheck(false);
    } else {
      setCommentCheck(true);
    }
    setErrorMessage(message);
  };

  return (
    <div className="col-[1/3] row-[3/4] relative sm:ms-[clamp(6px,0.93vw,18px)] sm:flex sm:items-center">
      <input
        className={`border ${
          type == 0 ? 'border-blue' : 'border-red'
        } px-[0.3em] py-[0.3em] sm:py-0 sm:px-[clamp(3px,0.57vw,11px)] sm:h-[clamp(1vh,2.083vw,3.7vh)] text-[clamp(14px,2.13vw,16px)] sm:text-[clamp(8px,1.041vw,20px)] w-full sm:w-[clamp(100px,18.23vw,350px)]`}
        type="text"
        placeholder="備考"
        name={`${keyprop}_comment`}
        onBlur={(e) => validationCheckHandler(e.target.value)}
      />
      <span className="text-red absolute left-0 bottom-[-1.5em] text-[clamp(5px,1.33vw,10px)] sm:text-[clamp(4px,0.521vw,10px)]">
        {errorMessage}
      </span>
    </div>
  );
}

export default Comment;
