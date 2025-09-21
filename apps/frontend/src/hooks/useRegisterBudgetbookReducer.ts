import { useReducer } from 'react';
/**
 * typeについて
 * @typedef { Object } State 共通ステート
 * @property {{ category_id: number; category: string; }} incomeCategory 収入カテゴリ
 * @property {{ category_id: number; category: string; }} expenseCategory 支出カテゴリ
 * @property {{ key: string; disabled: boolean; }} 登録項目のkeyとバリデーションの結果を管理する配列
 * @property { boolean } disabled 登録ボタンの活性・非活性
 */
type State = {
  incomeCategory: {
    category_id: number;
    category: string;
  }[];
  expenseCategory: {
    category_id: number;
    category: string;
  }[];
  registerArrayData: {
    key: string;
    disabled: boolean;
  }[];
  disabled: boolean;
};
/**
 * 共通ステートの初期値
 */
const defaultData: ReturnType<typeof useRegisterBudgetbookReducer> = {
  registerPageState: {
    incomeCategory: [],
    expenseCategory: [],
    registerArrayData: [{ key: '001', disabled: true }],
    disabled: true,
  },
  registerPageDispach: () => {},
};
/**
 * typeについて
 * @typedef { Object } Action 共通ステートを操作する処理と引数
 * @property { string } 処理の名前
 * @property { Object } payload 引数
 */
type Action =
  | {
      type: 'setDisabled';
      payload: {
        subject: { key: string; disabled: boolean };
      };
    }
  | {
      type: 'resetRegisterArray';
    }
  | {
      type: 'addRegister';
    }
  | {
      type: 'removeRegister';
      payload: {
        subject: { key: string };
      };
    }
  | {
      type: 'setCategories';
      payload: {
        incomeCategory: { category_id: number; category: string }[];
        expenseCategory: { category_id: number; category: string }[];
      };
    };
/**
 * typeについて
 * @typedef { Object } CustomHookType カスタムフック
 * @property { State } registerPageState 共通ステート
 * @property { React.ActionDispatch<[action: Action]> } registerPageDispach 共通処理
 */
type CustomHookType = {
  registerPageState: State;
  registerPageDispach: React.ActionDispatch<[action: Action]>;
};
/**
 * useReducerを用いた家計簿登録画面で使うステートの管理と操作を行うカスタムフック
 */
function useRegisterBudgetbookReducer(): CustomHookType {
  const [registerPageState, registerPageDispach] = useReducer(
    reducer,
    defaultData.registerPageState
  );
  return { registerPageState, registerPageDispach };
}
/**
 * 共通で呼び出す処理内容
 * @returns { State } ステートに値を返す
 */
function reducer(state: State, action: Action): State {
  const props: State = {
    ...state,
  };
  switch (action.type) {
    case 'setDisabled': {
      const findIndex = props.registerArrayData.findIndex(
        (d) => d.key === action.payload.subject.key
      );
      if (findIndex >= 0) {
        props.registerArrayData[findIndex].disabled =
          action.payload.subject.disabled;
      }
      props.disabled = registerDisabledCheck(props.registerArrayData);
      break;
    }
    case 'resetRegisterArray': {
      props.registerArrayData = [
        { key: String(new Date().getTime()), disabled: true },
      ];
      break;
    }
    case 'addRegister': {
      const arrayData = props.registerArrayData;
      const keyData = new Date().getTime();
      const pushData = { key: String(keyData), disabled: true };
      if (arrayData.find((d) => d.key == String(keyData))) {
        break;
      } else {
        arrayData.push(pushData);
      }
      break;
    }
    case 'removeRegister': {
      const subject = action.payload.subject.key;
      const arrayData = props.registerArrayData;
      const filterArrayData = arrayData.filter((d) => d.key !== subject);
      props.registerArrayData = filterArrayData;
      props.disabled = registerDisabledCheck(props.registerArrayData);
      break;
    }
    case 'setCategories': {
      props.incomeCategory = action.payload.incomeCategory;
      props.expenseCategory = action.payload.expenseCategory;
      break;
    }
    default:
      new Error('Action Error');
  }
  return props;
}

/**
 * 共通ステートからバリデーションエラーがあるか確認する関数
 * エラーがあればtrueを返す
 * @param {{ key:string; disabled:boolean }[]} arraydata registerArrayDataステート
 * @returns {boolean} 真偽値を返す
 */
const registerDisabledCheck = (
  arraydata: {
    key: string;
    disabled: boolean;
  }[]
): boolean => {
  const findDisabled = arraydata.find((d) => d.disabled === true);
  if (findDisabled) {
    return true;
  } else {
    return false;
  }
};

export { useRegisterBudgetbookReducer, defaultData };
