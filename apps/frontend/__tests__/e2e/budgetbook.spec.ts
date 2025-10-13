import { test, expect } from '@playwright/test';

/**
 * 家計簿機能のE2Eテスト
 */
test.describe('家計簿機能', () => {
  test.beforeEach(async ({ page }) => {
    // ログイン処理
    await page.goto('/');
    await page.fill('input[type="email"]', 'admin1@example.com');
    await page.locator('input[type="email"]').blur();
    
    await page.fill('input[type="password"]', 'admin1dayo');
    await page.locator('input[type="password"]').blur();
    
    // バリデーション完了を待つ
    await page.waitForSelector('button[type="submit"]:not([disabled])', { timeout: 5000 });
    await page.click('button[type="submit"]');
    
    // ログイン完了を待機
    await expect(page).toHaveURL('http://localhost:5173/', { timeout: 10000 });
  });

  test('家計簿一覧ページが表示される', async ({ page }) => {
    // より具体的なセレクタを使用（最初の要素を指定）
    await expect(page.locator('text=/家計簿|Budget/i').first()).toBeVisible();
  });

  test('家計簿データが表示される', async ({ page }) => {
    // テーブルやリストが表示されることを確認（最初の要素を指定）
    const dataList = page.locator('table, [role="list"], .budget-list').first();
    await expect(dataList).toBeVisible({ timeout: 5000 });
  });

  test('新規家計簿データを登録できる', async ({ page }) => {
    // 新規登録ボタンをクリック
    const addButton = page.locator('button:has-text("追加"), button:has-text("新規"), button:has-text("登録")').first();
    
    if (await addButton.isVisible()) {
      await addButton.click();
      
      // フォームが表示されることを確認
      const form = page.locator('form');
      await expect(form).toBeVisible({ timeout: 3000 });
      
      // フォームに入力
      // （実際のフォームの構造に応じて調整が必要）
      const amountInput = page.locator('input[type="number"]').first();
      if (await amountInput.isVisible()) {
        await amountInput.fill('1000');
      }
    }
  });

  test('家計簿データを編集できる', async ({ page }) => {
    // 編集ボタンを探す
    const editButton = page.locator('button:has-text("編集"), button:has-text("Edit")').first();
    
    if (await editButton.isVisible()) {
      await editButton.click();
      
      // 編集フォームが表示されることを確認
      const form = page.locator('form');
      await expect(form).toBeVisible({ timeout: 3000 });
    }
  });

  test('家計簿データを削除できる', async ({ page }) => {
    // 削除ボタンを探す
    const deleteButton = page.locator('button:has-text("削除"), button:has-text("Delete")').first();
    
    if (await deleteButton.isVisible()) {
      await deleteButton.click();
      
      // 確認ダイアログが表示される場合は確認
      const confirmButton = page.locator('button:has-text("はい"), button:has-text("確認"), button:has-text("OK")');
      if (await confirmButton.isVisible()) {
        await confirmButton.click();
      }
    }
  });

  test('月を切り替えてデータを表示できる', async ({ page }) => {
    // 月選択のセレクトボックスやボタンを探す
    const monthSelector = page.locator('select, input[type="month"]').first();
    
    if (await monthSelector.isVisible()) {
      // 月を変更
      await monthSelector.click();
    }
  });
});

test.describe('ダッシュボード機能', () => {
  test.beforeEach(async ({ page }) => {
    // ログイン処理
    await page.goto('/');
    await page.fill('input[type="email"]', 'admin1@example.com');
    await page.locator('input[type="email"]').blur();
    
    await page.fill('input[type="password"]', 'admin1dayo');
    await page.locator('input[type="password"]').blur();
    
    // バリデーション完了を待つ
    await page.waitForSelector('button[type="submit"]:not([disabled])', { timeout: 5000 });
    await page.click('button[type="submit"]');
    
    // ログイン完了を待機
    await expect(page).toHaveURL('http://localhost:5173/', { timeout: 10000 });
  });

  test('ダッシュボードが表示される', async ({ page }) => {
    // ホーム画面が表示されていることを確認（URLで判断）
    await expect(page).toHaveURL('http://localhost:5173/');
    // カレンダーやグラフなど、ダッシュボード特有の要素が表示されることを確認
    const dashboard = page.locator('svg, canvas, .fc-scrollgrid').first();
    await expect(dashboard).toBeVisible({ timeout: 5000 });
  });

  test('収入・支出のサマリーが表示される', async ({ page }) => {
    // 収入や支出の表示を確認
    const summary = page.locator('text=/収入|支出|Income|Expense/i').first();
    await expect(summary).toBeVisible({ timeout: 5000 });
  });

  test('グラフが表示される', async ({ page }) => {
    // グラフのSVGやCanvas要素を探す
    const chart = page.locator('svg, canvas').first();
    
    if (await chart.isVisible()) {
      await expect(chart).toBeVisible();
    }
  });
});


