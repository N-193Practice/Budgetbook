import type { JSX } from 'react';
/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } UserProps
 * @property { string } user_name ユーザー名
 * @property { string } mail メールアドレス
 * @property { string } password パスワード
 */
type UserProps = {
  user_name: string;
  mail: string;
  password: string;
};
/**
 * ユーザー情報表示コンポーネント
 * @param { Array } props APIから取得したユーザー情報
 * @returns {JSX.Element} ユーザー情報表示
 */
function MypageData({ props }: { props: UserProps }): JSX.Element {
  /**
   * パスワードを3文字以降を●にする関数
   * preplaceAllを利用する方針の場合不要
   * @param { string } word パスワード
   * @returns { string } 3文字以降を●にしたパスワード
   */
  const passwordhash = (word: string): string => {
    const wordSlice = word
      .slice(2)
      .split('')
      .map(() => {
        return '●';
      })
      .join('');
    const result = word.slice(0, 2) + wordSlice;
    return result;
  };
  const password = passwordhash(props.password);

  return (
    <div className="max-w-[clamp(150px,50vw,375px)] sm:max-w-[clamp(100px,15.625vw,300px)] mx-auto flex flex-col gap-y-[clamp(10px,4.26vw,32px)] sm:gap-y-[clamp(10px,1.354vw,26px)]">
      <div>
        <div className="leading-none text-[clamp(8px,2.133vw,16px)] sm:text-[clamp(8px,0.833vw,16px)]">
          ユーザー名
        </div>
        <div className="bg-category-gray leading-none text-center tracking-[0.2em] py-[clamp(5px,2vw,15px)] sm:py-[clamp(3px,0.52vw,10px)] text-[clamp(8px,3.2vw,24px)] sm:text-[clamp(8px,1.041vw,20px)]">
          {props.user_name}
        </div>
      </div>
      <div>
        <div className="leading-none text-[clamp(8px,2.133vw,16px)] sm:text-[clamp(8px,0.833vw,16px)]">
          メールアドレス
        </div>
        <div className="bg-category-gray leading-none text-center tracking-[0.05em] py-[clamp(5px,2vw,15px)] sm:py-[clamp(3px,0.52vw,10px)] text-[clamp(8px,3.2vw,24px)] sm:text-[clamp(8px,1.041vw,20px)]">
          {props.mail.length > 23
            ? props.mail.substring(0, 23) + '...'
            : props.mail}
        </div>
      </div>
      <div>
        <div className="leading-none text-[clamp(8px,2.133vw,16px)] sm:text-[clamp(8px,0.833vw,16px)]">
          パスワード
        </div>
        <div className="bg-category-gray leading-none text-center tracking-[0.1em] py-[clamp(5px,2vw,15px)] sm:py-[clamp(3px,0.52vw,10px)] text-[clamp(8px,3.2vw,24px)] sm:text-[clamp(8px,1.041vw,20px)]">
          {password}
        </div>
      </div>
    </div>
  );
}
export default MypageData;
