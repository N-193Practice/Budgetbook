import { registerUser, findUserByEmail } from '../../src/services/authService';
import { createTestUser } from '../helpers/testHelpers';
import { testUsers } from '../fixtures/testData';
import prisma from '../../src/config/prisma';

describe('authService', () => {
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

  // テスト終了後にクリーンアップ
  afterEach(async () => {
    await cleanupTestData();
  });

  afterAll(async () => {
    await cleanupTestData();
    await prisma.$disconnect();
  });

  describe('registerUser', () => {
    it('新しいユーザーを正常に登録できる', async () => {
      const result = await registerUser(
        testUsers.user1.user_name,
        testUsers.user1.email,
        testUsers.user1.password_hash
      );

      expect(result).toBeNull();

      // データベースに登録されたことを確認
      const user = await prisma.user.findFirst({
        where: { email: testUsers.user1.email },
      });

      expect(user).not.toBeNull();
      expect(user?.user_name).toBe(testUsers.user1.user_name);
      expect(user?.email).toBe(testUsers.user1.email);
      expect(user?.password_hash).toBe(testUsers.user1.password_hash);
    });

    it('複数のユーザーを登録できる', async () => {
      await registerUser(
        testUsers.user1.user_name,
        testUsers.user1.email,
        testUsers.user1.password_hash
      );

      await registerUser(
        testUsers.user2.user_name,
        testUsers.user2.email,
        testUsers.user2.password_hash
      );

      // テスト用ユーザーだけをカウント
      const testEmails = [testUsers.user1.email, testUsers.user2.email];
      const userCount = await prisma.user.count({
        where: { email: { in: testEmails } }
      });
      expect(userCount).toBe(2);
    });

    it('重複したメールアドレスでの登録時にエラーを返す', async () => {
      await registerUser(
        testUsers.user1.user_name,
        testUsers.user1.email,
        testUsers.user1.password_hash
      );

      const result = await registerUser(
        'anotheruser',
        testUsers.user1.email, // 同じメールアドレス
        'different_hash'
      );

      expect(result).not.toBeNull();
      expect(result).toHaveProperty('code');
    });
  });

  describe('findUserByEmail', () => {
    it('存在するユーザーをメールアドレスで取得できる', async () => {
      await createTestUser({
        user_name: testUsers.user1.user_name,
        email: testUsers.user1.email,
        password_hash: testUsers.user1.password_hash,
      });

      const user = await findUserByEmail(testUsers.user1.email);

      expect(user).not.toBeNull();
      expect(user?.email).toBe(testUsers.user1.email);
      expect(user?.user_name).toBe(testUsers.user1.user_name);
      expect(user?.password_hash).toBe(testUsers.user1.password_hash);
      expect(user).toHaveProperty('id');
    });

    it('存在しないメールアドレスの場合、nullを返す', async () => {
      const user = await findUserByEmail('nonexistent@example.com');
      expect(user).toBeNull();
    });

    it('複数のユーザーが存在する場合、正しいユーザーを取得できる', async () => {
      await createTestUser({
        user_name: testUsers.user1.user_name,
        email: testUsers.user1.email,
        password_hash: testUsers.user1.password_hash,
      });

      await createTestUser({
        user_name: testUsers.user2.user_name,
        email: testUsers.user2.email,
        password_hash: testUsers.user2.password_hash,
      });

      const user = await findUserByEmail(testUsers.user2.email);

      expect(user).not.toBeNull();
      expect(user?.email).toBe(testUsers.user2.email);
      expect(user?.user_name).toBe(testUsers.user2.user_name);
    });

    it('メールアドレスが大文字小文字を区別する', async () => {
      await createTestUser({
        user_name: testUsers.user1.user_name,
        email: testUsers.user1.email,
        password_hash: testUsers.user1.password_hash,
      });

      const user = await findUserByEmail(testUsers.user1.email.toUpperCase());
      expect(user).toBeNull();
    });
  });
});


