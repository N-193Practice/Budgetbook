import { createContext, useContext } from 'react';
import { type EditBudgetbookContextType } from '../providers/EditBudgetbookProvider';
/**
 * 編集中の状態を管理するために使用するカスタムフック
 */

export const EditBudgetbookContext = createContext<
  EditBudgetbookContextType | undefined
>(undefined);

export function useEditBudgetbookContext(): EditBudgetbookContextType {
  const context = useContext(EditBudgetbookContext);
  if (!context) {
    throw new Error(
      'useEditBudgetbookContext must be used within an EditBudgetbookProvider'
    );
  }
  return context;
}
