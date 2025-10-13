import {
  findUserByEmail,
  findUserById,
  updateUserById,
  deleteBudgetbookWithUser,
} from '../../src/services/userService';
import {
  createTestUser,
  createTestBudgetBook,
  getCategoryIdByName,
} from '../helpers/testHelpers';
import { testUsers, TYPE_ID } from '../fixtures/testData';
import prisma from '../../src/config/prisma';

describe('userService', () => {
  let testUserId: number;
  let categoryId: number;

  // クリーンアップ関数
  const cleanupTestData = async () => {
    const testEmails = [testUsers.user1.email, testUsers.user2.email, testUsers.user3.email];
    
    // 1. まずテストユーザーのIDを取得
    const testUsersList = await prisma.user.findMany({
      where: { email: { in: testEmails } },
      select: { id: true }
    });
    
    const testUserIds = testUsersList.map(u => u.id);
    
    // 2. 家計簿データを削除
    if (testUserIds.length > 0) {
      await prisma.budgetBook.deleteMany({
        where: { user_id: { in: testUserIds } }
      });
    }
    
    // 3. ユーザーを削除
    await prisma.user.deleteMany({
      where: { email: { in: testEmails } }
    });
  };

  beforeEach(async () => {
    const user = await createTestUser({
      user_name: testUsers.user1.user_name,
      email: testUsers.user1.email,
      password_hash: testUsers.user1.password_hash,
    });
    testUserId = user.id;
    categoryId = await getCategoryIdByName('食費');
  });

  // テスト終了後にクリーンアップ
  afterEach(async () => {
    await cleanupTestData();
  });

  afterAll(async () => {
    await cleanupTestData();
    await prisma.$disconnect();
  });

  describe('findUserByEmail', () => {
    it('メールアドレスでユーザーIDを取得できる', async () => {
      const user = await findUserByEmail(testUsers.user1.email);

      expect(user).not.toBeNull();
      expect(user?.id).toBe(testUserId);
    });

    it('存在しないメールアドレスの場合、nullを返す', async () => {
      const user = await findUserByEmail('nonexistent@example.com');
      expect(user).toBeNull();
    });

    it('複数ユーザーが存在する場合、正しいIDを返す', async () => {
      const user2 = await createTestUser({
        user_name: testUsers.user2.user_name,
        email: testUsers.user2.email,
        password_hash: testUsers.user2.password_hash,
      });

      const foundUser = await findUserByEmail(testUsers.user2.email);
      expect(foundUser?.id).toBe(user2.id);
    });
  });

  describe('findUserById', () => {
    it('ユーザーIDで詳細情報を取得できる', async () => {
      const user = await findUserById(testUserId);

      expect(user).not.toBeNull();
      expect(user?.user_name).toBe(testUsers.user1.user_name);
      expect(user?.email).toBe(testUsers.user1.email);
      expect(user?.password_hash).toBe(testUsers.user1.password_hash);
    });

    it('存在しないユーザーIDの場合、nullを返す', async () => {
      const user = await findUserById(99999);
      expect(user).toBeNull();
    });

    it('返されるデータにIDが含まれていない（セキュリティ考慮）', async () => {
      const user = await findUserById(testUserId);
      expect(user).not.toHaveProperty('id');
    });
  });

  describe('updateUserById', () => {
    it('ユーザー名を更新できる', async () => {
      const newUserName = 'updateusr';
      const updatedUser = await updateUserById(testUserId, {
        user_name: newUserName,
      });

      expect(updatedUser.user_name).toBe(newUserName);
      expect(updatedUser.email).toBe(testUsers.user1.email);

      // データベースで確認
      const user = await prisma.user.findUnique({
        where: { id: testUserId },
      });
      expect(user?.user_name).toBe(newUserName);
    });

    it('メールアドレスを更新できる', async () => {
      // ユニークなメールアドレスを生成
      const newEmail = `newemail-${Date.now()}@example.com`;
      const updatedUser = await updateUserById(testUserId, {
        email: newEmail,
      });

      expect(updatedUser.email).toBe(newEmail);
      expect(updatedUser.user_name).toBe(testUsers.user1.user_name);
    });

    it('パスワードハッシュを更新できる', async () => {
      const newPasswordHash = 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6:1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d';
      const updatedUser = await updateUserById(testUserId, {
        password_hash: newPasswordHash,
      });

      expect(updatedUser.password_hash).toBe(newPasswordHash);
    });

    it('複数のフィールドを同時に更新できる', async () => {
      // ユニークなメールアドレスを生成
      const uniqueEmail = `multifield-${Date.now()}@example.com`;
      const updates = {
        user_name: 'multiuser',
        email: uniqueEmail,
        password_hash: 'b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6:2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e',
      };

      const updatedUser = await updateUserById(testUserId, updates);

      expect(updatedUser.user_name).toBe(updates.user_name);
      expect(updatedUser.email).toBe(updates.email);
      expect(updatedUser.password_hash).toBe(updates.password_hash);
    });

    it('存在しないユーザーIDの更新時にエラーが発生する', async () => {
      await expect(
        updateUserById(99999, { user_name: 'nonexistent' })
      ).rejects.toThrow();
    });
  });

  describe('deleteBudgetbookWithUser', () => {
    it('ユーザーと関連する家計簿データをすべて削除できる', async () => {
      // 家計簿データを作成
      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 1000,
        comment: 'テスト1',
        occurred_date: new Date(2025, 5, 1),
      });

      await createTestBudgetBook({
        user_id: testUserId,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 2000,
        comment: 'テスト2',
        occurred_date: new Date(2025, 5, 2),
      });

      const result = await deleteBudgetbookWithUser(testUserId);
      expect(result).toBeNull();

      // ユーザーが削除されたことを確認
      const user = await prisma.user.findUnique({
        where: { id: testUserId },
      });
      expect(user).toBeNull();

      // 家計簿データが削除されたことを確認
      const budgetbooks = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
      });
      expect(budgetbooks).toHaveLength(0);
    });

    it('家計簿データがないユーザーも削除できる', async () => {
      const result = await deleteBudgetbookWithUser(testUserId);
      expect(result).toBeNull();

      const user = await prisma.user.findUnique({
        where: { id: testUserId },
      });
      expect(user).toBeNull();
    });

    it('複数の家計簿データを持つユーザーを削除できる', async () => {
      // 10件の家計簿データを作成
      for (let i = 0; i < 10; i++) {
        await createTestBudgetBook({
          user_id: testUserId,
          type_id: TYPE_ID.EXPENSE,
          category_id: categoryId,
          amount: (i + 1) * 1000,
          comment: `テスト${i + 1}`,
          occurred_date: new Date(2025, 5, i + 1),
        });
      }

      const result = await deleteBudgetbookWithUser(testUserId);
      expect(result).toBeNull();

      const budgetbooks = await prisma.budgetBook.findMany({
        where: { user_id: testUserId },
      });
      expect(budgetbooks).toHaveLength(0);
    });

    it('他のユーザーのデータには影響しない', async () => {
      // 別のユーザーを作成
      const user2 = await createTestUser({
        user_name: testUsers.user2.user_name,
        email: testUsers.user2.email,
        password_hash: testUsers.user2.password_hash,
      });

      await createTestBudgetBook({
        user_id: user2.id,
        type_id: TYPE_ID.EXPENSE,
        category_id: categoryId,
        amount: 5000,
        comment: 'user2のデータ',
        occurred_date: new Date(2025, 5, 15),
      });

      // user1を削除
      await deleteBudgetbookWithUser(testUserId);

      // user2のデータは残っていることを確認
      const user2Data = await prisma.user.findUnique({
        where: { id: user2.id },
      });
      expect(user2Data).not.toBeNull();

      const user2Budgetbooks = await prisma.budgetBook.findMany({
        where: { user_id: user2.id },
      });
      expect(user2Budgetbooks).toHaveLength(1);
    });

    it('存在しないユーザーIDの削除時にエラーを返す', async () => {
      const result = await deleteBudgetbookWithUser(99999);
      expect(result).not.toBeNull();
    });
  });
});

