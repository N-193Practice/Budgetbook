import { type JSX, createContext } from 'react';
import {
  useRegisterBudgetbookReducer,
  defaultData,
} from '../hooks/useRegisterBudgetbookReducer';
const RegisterBudgetbookContext = createContext(defaultData);
/**
 * 新規登録画面で使うグローバルステートを呼び出すコンポーネント
 * @param {React.ReactNode} children 子要素
 * @returns {JSX.Element}
 */
function RegisterBudgetbookProvider({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <RegisterBudgetbookContext.Provider value={useRegisterBudgetbookReducer()}>
      {children}
    </RegisterBudgetbookContext.Provider>
  );
}

export { RegisterBudgetbookContext, RegisterBudgetbookProvider };
