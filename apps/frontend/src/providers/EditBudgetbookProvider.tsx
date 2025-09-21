import { useState, type ReactNode } from 'react';
import { EditBudgetbookContext } from '../hooks/useEditBudgetbookContext';

/**
 * 編集する家計簿IDを管理するためのコンテキストプロバイダー
 */
export type EditBudgetbookContextType = {
  editData: number | null;
  setEditData: React.Dispatch<React.SetStateAction<number | null>>;
};
export function EditBudgetbookProvider({ children }: { children: ReactNode }) {
  const [editData, setEditData] = useState<number | null>(null);

  return (
    <EditBudgetbookContext.Provider value={{ editData, setEditData }}>
      {children}
    </EditBudgetbookContext.Provider>
  );
}
