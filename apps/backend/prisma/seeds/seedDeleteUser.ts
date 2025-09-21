import prisma from '../../src/config/prisma';

export async function main() {
  // 1. テーブル初期化
  await prisma.budgetBook.deleteMany();
  await prisma.user.deleteMany();

  // 2. ユーザー作成
  const createdUsers = await prisma.user.createMany({
    data: [
      {
        user_name: 'admin1',
        email: 'admin1@example.com',
        password_hash:
          'fae3b2133bde74c1bea5863f0b912eb8:d36da3dc519e65d8b1a8aaa3f14163d8',
      },
      {
        user_name: 'admin2',
        email: 'admin2@example.com',
        password_hash:
          'e0c0c38968f04929ca7c5a94abc0bfbf:17afac7ccdabc0e317e190f4456c9ef6',
      },
      {
        user_name: 'admin3',
        email: 'admin3@example.com',
        password_hash:
          '32a76866137f4db8fa43c66ca03d616f:be912ae86f7ce1aacb53a562f25e7e34',
      },
    ],
    skipDuplicates: true,
  });

  // 3. 各ユーザーのIDを取得
  const users = await prisma.user.findMany({
    where: {
      email: {
        in: ['admin1@example.com', 'admin2@example.com', 'admin3@example.com'],
      },
    },
  });

  // 4. admin1 に家計簿データ追加
  const admin1 = users.find((u) => u.email === 'admin1@example.com');
  if (admin1) {
    await prisma.budgetBook.createMany({
      data: [
        {
          user_id: admin1.id,
          type_id: 0, // 収入
          category_id: 0, // 給料
          amount: 300000,
          comment: '月給',
          occurred_date: new Date('2025-07-01'),
        },
        {
          user_id: admin1.id,
          type_id: 0,
          category_id: 3, // 副業
          amount: 40000,
          comment: '副業収入',
          occurred_date: new Date('2025-07-10'),
        },
        {
          user_id: admin1.id,
          type_id: 1, // 支出
          category_id: 7, // 食費
          amount: 15000,
          comment: 'スーパー',
          occurred_date: new Date('2025-07-05'),
        },
        {
          user_id: admin1.id,
          type_id: 1,
          category_id: 9, // 光熱費
          amount: 10000,
          comment: '電気代',
          occurred_date: new Date('2025-07-08'),
        },
        {
          user_id: admin1.id,
          type_id: 1,
          category_id: 10, // 趣味
          amount: 8000,
          comment: 'ゲーム',
          occurred_date: new Date('2025-07-15'),
        },
      ],
    });

    console.log('admin1 の家計簿データを追加しました');
  }
  const admin2 = users.find((u) => u.email === 'admin2@example.com');
  if (admin2) {
    await prisma.budgetBook.createMany({
      data: [
        {
          user_id: admin2.id,
          type_id: 0, // 収入
          category_id: 0, // 給料
          amount: 300000,
          comment: '月給',
          occurred_date: new Date('2025-06-01'),
        },
        {
          user_id: admin2.id,
          type_id: 0,
          category_id: 3, // 副業
          amount: 40000,
          comment: '副業収入',
          occurred_date: new Date('2025-06-10'),
        },
        {
          user_id: admin2.id,
          type_id: 1, // 支出
          category_id: 7, // 食費
          amount: 15000,
          comment: 'スーパー',
          occurred_date: new Date('2025-06-05'),
        },
        {
          user_id: admin2.id,
          type_id: 1,
          category_id: 9, // 光熱費
          amount: 10000,
          comment: '電気代',
          occurred_date: new Date('2025-06-08'),
        },
        {
          user_id: admin2.id,
          type_id: 1,
          category_id: 10, // 趣味
          amount: 8000,
          comment: 'ゲーム',
          occurred_date: new Date('2025-06-15'),
        },
      ],
    });

    console.log('admin2 の家計簿データを追加しました');
  }
  const admin3 = users.find((u) => u.email === 'admin3@example.com');
  if (admin3) {
    await prisma.budgetBook.createMany({
      data: [
        {
          user_id: admin3.id,
          type_id: 0, // 収入
          category_id: 0, // 給料
          amount: 300000,
          comment: '月給',
          occurred_date: new Date('2025-05-01'),
        },
        {
          user_id: admin3.id,
          type_id: 0,
          category_id: 3, // 副業
          amount: 40000,
          comment: '副業収入',
          occurred_date: new Date('2025-05-10'),
        },
        {
          user_id: admin3.id,
          type_id: 1, // 支出
          category_id: 7, // 食費
          amount: 15000,
          comment: 'スーパー',
          occurred_date: new Date('2025-05-05'),
        },
        {
          user_id: admin3.id,
          type_id: 1,
          category_id: 9, // 光熱費
          amount: 10000,
          comment: '電気代',
          occurred_date: new Date('2025-05-08'),
        },
        {
          user_id: admin3.id,
          type_id: 1,
          category_id: 10, // 趣味
          amount: 8000,
          comment: 'ゲーム',
          occurred_date: new Date('2025-05-15'),
        },
      ],
    });

    console.log('admin3 の家計簿データを追加しました');
  }
}

// 直接実行された場合のみ main() を呼ぶ
if (require.main === module) {
  main()
    .then(() => {
      console.log('Database seeding completed successfully.');
    })
    .catch((e) => {
      console.error(e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
