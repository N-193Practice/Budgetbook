import prisma from '../../src/config/prisma';

// ユーザーIDを取得する関数
async function getUserId(userName: string): Promise<number> {
  const user = await prisma.user.findFirst({
    where: { user_name: userName },
  });
  if (!user) {
    throw new Error(`User ${userName} not found`);
  }
  return user.id;
}

// カテゴリIDを取得する関数
async function getCategoryId(categoryName: string): Promise<number> {
  const category = await prisma.category.findFirst({
    where: { category: categoryName },
  });
  if (!category) {
    throw new Error(`Category ${categoryName} not found`);
  }
  return category.id;
}

// 支出の「その他」カテゴリー（ID:14）を取得する関数
async function getExpenseOtherCategoryId(): Promise<number> {
  const category = await prisma.category.findFirst({
    where: { 
      category: 'その他',
      type_id: 1 // 支出
    },
  });
  if (!category) {
    throw new Error('Expense "その他" category not found');
  }
  return category.id;
}

// admin1: 2024年7月分 - 支出のみ
async function createAdmin1Dataset1(userId: number) {
  // 2024年7月15日に金額があるデータ
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 50000,
      comment: '食費',
      occurred_date: new Date(2024, 6, 15), // 2024年7月15日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 50000,
      comment: '日用品',
      occurred_date: new Date(2024, 6, 15), // 2024年7月15日
    },
  });

  // 1月の中で0円で登録されたデータがある（同日0円の複数カテゴリデータ）
  // 2024年7月20日
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('その他'),
      amount: 0,
      comment: '支出0円テスト',
      occurred_date: new Date(2024, 6, 20), // 2024年7月20日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 0,
      comment: '食費0円',
      occurred_date: new Date(2024, 6, 20), // 2024年7月20日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 0,
      comment: '日用品0円',
      occurred_date: new Date(2024, 6, 20), // 2024年7月20日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('光熱費・通信費'),
      amount: 0,
      comment: '光熱費0円',
      occurred_date: new Date(2024, 6, 20), // 2024年7月20日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('趣味'),
      amount: 0,
      comment: '趣味0円',
      occurred_date: new Date(2024, 6, 20), // 2024年7月20日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('医療保険'),
      amount: 0,
      comment: '医療保険0円',
      occurred_date: new Date(2024, 6, 20), // 2024年7月20日（同日）
    },
  });

  // 2024年7月25日
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 0,
      comment: '食費0円',
      occurred_date: new Date(2024, 6, 25), // 2024年7月25日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 0,
      comment: '日用品0円',
      occurred_date: new Date(2024, 6, 25), // 2024年7月25日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('光熱費・通信費'),
      amount: 0,
      comment: '光熱費0円',
      occurred_date: new Date(2024, 6, 25), // 2024年7月25日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('趣味'),
      amount: 0,
      comment: '趣味0円',
      occurred_date: new Date(2024, 6, 25), // 2024年7月25日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('医療保険'),
      amount: 0,
      comment: '医療保険0円',
      occurred_date: new Date(2024, 6, 25), // 2024年7月25日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('交通費'),
      amount: 0,
      comment: '交通費0円',
      occurred_date: new Date(2024, 6, 25), // 2024年7月25日（同日）
    },
  });
}

// admin1: 2025年4月分 - 収入のみ
async function createAdmin1Dataset2(userId: number) {
  // 2025年4月15日に金額があるデータ
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 80000,
      comment: '給料',
      occurred_date: new Date(2025, 3, 15), // 2025年4月15日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 80000,
      comment: '年金',
      occurred_date: new Date(2025, 3, 15), // 2025年4月15日
    },
  });

  // 1月の中で0円で登録されたデータがある（同日0円の複数カテゴリデータ）
  // 2025年4月20日
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('その他'),
      amount: 0,
      comment: '収入0円テスト',
      occurred_date: new Date(2025, 3, 20), // 2025年4月20日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 0,
      comment: '給料0円',
      occurred_date: new Date(2025, 3, 20), // 2025年4月20日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 0,
      comment: '年金0円',
      occurred_date: new Date(2025, 3, 20), // 2025年4月20日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('副業'),
      amount: 0,
      comment: '副業0円',
      occurred_date: new Date(2025, 3, 20), // 2025年4月20日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('おこづかい'),
      amount: 0,
      comment: 'おこづかい0円',
      occurred_date: new Date(2025, 3, 20), // 2025年4月20日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('不動産所得'),
      amount: 0,
      comment: '不動産所得0円',
      occurred_date: new Date(2025, 3, 20), // 2025年4月20日（同日）
    },
  });

  // 2025年4月25日
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 0,
      comment: '給料0円',
      occurred_date: new Date(2025, 3, 25), // 2025年4月25日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 0,
      comment: '年金0円',
      occurred_date: new Date(2025, 3, 25), // 2025年4月25日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('副業'),
      amount: 0,
      comment: '副業0円',
      occurred_date: new Date(2025, 3, 25), // 2025年4月25日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('おこづかい'),
      amount: 0,
      comment: 'おこづかい0円',
      occurred_date: new Date(2025, 3, 25), // 2025年4月25日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('不動産所得'),
      amount: 0,
      comment: '不動産所得0円',
      occurred_date: new Date(2025, 3, 25), // 2025年4月25日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('一時所得'),
      amount: 0,
      comment: '一時所得0円',
      occurred_date: new Date(2025, 3, 25), // 2025年4月25日（同日）
    },
  });
}

// admin1: 2025年6月分 - 収入・支出両方
async function createAdmin1Dataset3(userId: number) {
  // 収入合計が0円の日がある（6月10日）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 50000,
      comment: '給料',
      occurred_date: new Date(2025, 5, 10), // 2025年6月10日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 50000,
      comment: '年金',
      occurred_date: new Date(2025, 5, 10), // 2025年6月10日
    },
  });

  // 収入合計が0円の日がある（6月20日）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('おこづかい'),
      amount: 35000,
      comment: 'おこづかい',
      occurred_date: new Date(2025, 5, 20), // 2025年6月20日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('副業'),
      amount: 35000,
      comment: '副業',
      occurred_date: new Date(2025, 5, 20), // 2025年6月20日
    },
  });

  // 支出合計が0円の日がある（6月15日）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 40000,
      comment: '食費',
      occurred_date: new Date(2025, 5, 15), // 2025年6月15日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 40000,
      comment: '日用品',
      occurred_date: new Date(2025, 5, 15), // 2025年6月15日
    },
  });

  // 支出合計が0円の日がある（6月25日）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('光熱費・通信費'),
      amount: 30000,
      comment: '光熱費・通信費',
      occurred_date: new Date(2025, 5, 25), // 2025年6月25日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('趣味'),
      amount: 30000,
      comment: '趣味',
      occurred_date: new Date(2025, 5, 25), // 2025年6月25日
    },
  });

  // 収入・支出のデータがある日がある
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 100000,
      comment: '給料',
      occurred_date: new Date(2025, 5, 20), // 2025年6月20日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 60000,
      comment: '食費',
      occurred_date: new Date(2025, 5, 20), // 2025年6月20日
    },
  });

  // 同日に同カテゴリで様々な金額のデータがある（支出）
  const expenseAmounts = [1000, 2000, 3000, 4000, 5000];
  for (let i = 0; i < expenseAmounts.length; i++) {
    await prisma.budgetBook.create({
      data: {
        user_id: userId,
        type_id: 1,
        category_id: await getCategoryId('食費'),
        amount: expenseAmounts[i],
        comment: `支出金額順テスト${i + 1}`,
        occurred_date: new Date(2025, 5, 25), // 2025年6月25日（同じ日）
      },
    });
  }

  // 同日に同カテゴリで様々な金額のデータがある（収入）
  const incomeAmounts = [6000, 7000, 8000, 9000, 10000];
  for (let i = 0; i < incomeAmounts.length; i++) {
    await prisma.budgetBook.create({
      data: {
        user_id: userId,
        type_id: 0,
        category_id: await getCategoryId('給料'),
        amount: incomeAmounts[i],
        comment: `収入金額順テスト${i + 1}`,
        occurred_date: new Date(2025, 5, 25), // 2025年6月25日（同じ日）
      },
    });
  }

  // 1月の中で0円で登録されたデータがある（収入、支出それぞれ同日0円の複数カテゴリデータ）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('その他'),
      amount: 0,
      comment: '収入0円テスト',
      occurred_date: new Date(2025, 5, 5), // 2025年6月5日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 0,
      comment: '給料0円',
      occurred_date: new Date(2025, 5, 5), // 2025年6月5日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 0,
      comment: '年金0円',
      occurred_date: new Date(2025, 5, 5), // 2025年6月5日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 0,
      comment: '食費0円',
      occurred_date: new Date(2025, 5, 5), // 2025年6月5日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 0,
      comment: '日用品0円',
      occurred_date: new Date(2025, 5, 5), // 2025年6月5日（同日）
    },
  });

  // 収入、支出それぞれ月初・月末のデータがある
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 120000,
      comment: '月初給料',
      occurred_date: new Date(2025, 5, 1), // 2025年6月1日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 80000,
      comment: '月初年金',
      occurred_date: new Date(2025, 5, 1), // 2025年6月1日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('住宅'),
      amount: 80000,
      comment: '月末住宅費',
      occurred_date: new Date(2025, 5, 30), // 2025年6月30日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('光熱費・通信費'),
      amount: 60000,
      comment: '月末光熱費',
      occurred_date: new Date(2025, 5, 30), // 2025年6月30日
    },
  });
}

// admin2: 2025年6月分 - 収入・支出両方
async function createAdmin2Dataset1(userId: number) {
  // 収入・支出それぞれに同日カテゴリのデータがある
  // 2025年6月1日 - 収入データ
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 150000,
      comment: '給料',
      occurred_date: new Date(2025, 5, 1), // 2025年6月1日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('おこづかい'),
      amount: 30000,
      comment: 'おこづかい',
      occurred_date: new Date(2025, 5, 1), // 2025年6月1日
    },
  });

  // 2025年6月1日 - 支出データ
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 80000,
      comment: '食費',
      occurred_date: new Date(2025, 5, 1), // 2025年6月1日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 30000,
      comment: '日用品',
      occurred_date: new Date(2025, 5, 1), // 2025年6月1日
    },
  });

  // 2025年6月15日 - 収入データ
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 80000,
      comment: '年金',
      occurred_date: new Date(2025, 5, 15), // 2025年6月15日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('副業'),
      amount: 50000,
      comment: '副業',
      occurred_date: new Date(2025, 5, 15), // 2025年6月15日
    },
  });

  // 2025年6月15日 - 支出データ
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('光熱費・通信費'),
      amount: 40000,
      comment: '光熱費・通信費',
      occurred_date: new Date(2025, 5, 15), // 2025年6月15日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('趣味'),
      amount: 25000,
      comment: '趣味',
      occurred_date: new Date(2025, 5, 15), // 2025年6月15日
    },
  });

  // 2025年6月25日 - 収入データ
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('不動産所得'),
      amount: 60000,
      comment: '不動産所得',
      occurred_date: new Date(2025, 5, 25), // 2025年6月25日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('一時所得'),
      amount: 20000,
      comment: '一時所得',
      occurred_date: new Date(2025, 5, 25), // 2025年6月25日
    },
  });

  // 2025年6月25日 - 支出データ
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('医療保険'),
      amount: 35000,
      comment: '医療保険',
      occurred_date: new Date(2025, 5, 25), // 2025年6月25日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('交通費'),
      amount: 15000,
      comment: '交通費',
      occurred_date: new Date(2025, 5, 25), // 2025年6月25日
    },
  });
}

// admin2: 2025年7月分 - 収入・支出両方
async function createAdmin2Dataset2(userId: number) {
  // 1月の中で複数日のデータがある（収入データを複数追加）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 180000,
      comment: '給料',
      occurred_date: new Date(2025, 6, 10), // 2025年7月10日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 90000,
      comment: '年金',
      occurred_date: new Date(2025, 6, 15), // 2025年7月15日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('副業'),
      amount: 60000,
      comment: '副業',
      occurred_date: new Date(2025, 6, 20), // 2025年7月20日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('おこづかい'),
      amount: 40000,
      comment: 'おこづかい',
      occurred_date: new Date(2025, 6, 25), // 2025年7月25日
    },
  });

  // 同日に複数の収入カテゴリのデータがある（7月5日）
  const incomeCategories = ['給料', '年金', '副業', 'おこづかい'];
  for (let i = 0; i < incomeCategories.length; i++) {
    await prisma.budgetBook.create({
      data: {
        user_id: userId,
        type_id: 0,
        category_id: await getCategoryId(incomeCategories[i]),
        amount: (i + 1) * 20000,
        comment: `${incomeCategories[i]}のテスト`,
        occurred_date: new Date(2025, 6, 5), // 2025年7月5日（同じ日）
      },
    });
  }

  // 支出データ
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 90000,
      comment: '食費',
      occurred_date: new Date(2025, 6, 15), // 2025年7月15日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 40000,
      comment: '日用品',
      occurred_date: new Date(2025, 6, 20), // 2025年7月20日
    },
  });

  // 同日に複数のカテゴリのデータがある（支出）
  const categories = ['食費', '日用品', '光熱費・通信費', '趣味', '医療保険'];
  for (let i = 0; i < categories.length; i++) {
    await prisma.budgetBook.create({
      data: {
        user_id: userId,
        type_id: 1,
        category_id: await getCategoryId(categories[i]),
        amount: (i + 1) * 15000,
        comment: `${categories[i]}のテスト`,
        occurred_date: new Date(2025, 6, 25), // 2025年7月25日（同じ日）
      },
    });
  }
}

// admin3: 2025年4月分 - 収入・支出両方
async function createAdmin3Dataset1(userId: number) {
  // 0円パターン（月の合計収入・支出を計算した結果0円）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 100000,
      comment: '給料（月合計0円テスト用）',
      occurred_date: new Date(2025, 3, 20), // 2025年4月20日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 100000,
      comment: '食費（月合計0円テスト用）',
      occurred_date: new Date(2025, 3, 20), // 2025年4月20日
    },
  });

  // 収入合計が0円の日がある（4月10日）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 30000,
      comment: '給料',
      occurred_date: new Date(2025, 3, 10), // 2025年4月10日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 30000,
      comment: '年金',
      occurred_date: new Date(2025, 3, 10), // 2025年4月10日
    },
  });

  // 収入合計が0円の日がある（4月25日）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('おこづかい'),
      amount: 40000,
      comment: 'おこづかい',
      occurred_date: new Date(2025, 3, 25), // 2025年4月25日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('副業'),
      amount: 40000,
      comment: '副業',
      occurred_date: new Date(2025, 3, 25), // 2025年4月25日
    },
  });

  // 支出合計が0円の日がある（4月15日）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 50000,
      comment: '食費',
      occurred_date: new Date(2025, 3, 15), // 2025年4月15日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 50000,
      comment: '日用品',
      occurred_date: new Date(2025, 3, 15), // 2025年4月15日
    },
  });

  // 支出合計が0円の日がある（4月30日）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('光熱費・通信費'),
      amount: 35000,
      comment: '光熱費・通信費',
      occurred_date: new Date(2025, 3, 30), // 2025年4月30日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('趣味'),
      amount: 35000,
      comment: '趣味',
      occurred_date: new Date(2025, 3, 30), // 2025年4月30日
    },
  });

  // 1月の中で複数日のデータがある
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('副業'),
      amount: 30000,
      comment: '副業',
      occurred_date: new Date(2025, 3, 25), // 2025年4月25日
    },
  });

  // 1月の中で0円で登録されたデータがある（収入、支出それぞれ同日0円の複数カテゴリデータ）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('その他'),
      amount: 0,
      comment: '収入0円テスト',
      occurred_date: new Date(2025, 3, 5), // 2025年4月5日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 0,
      comment: '給料0円',
      occurred_date: new Date(2025, 3, 5), // 2025年4月5日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 0,
      comment: '年金0円',
      occurred_date: new Date(2025, 3, 5), // 2025年4月5日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 0,
      comment: '食費0円',
      occurred_date: new Date(2025, 3, 5), // 2025年4月5日（同日）
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 0,
      comment: '日用品0円',
      occurred_date: new Date(2025, 3, 5), // 2025年4月5日（同日）
    },
  });
}

// admin3: 2025年6月分 - 収入・支出両方
async function createAdmin3Dataset2(userId: number) {
  // プラスパターン（月の合計収入・支出を計算した結果プラスになる）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 200000,
      comment: '給料',
      occurred_date: new Date(2025, 5, 20), // 2025年6月20日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 120000,
      comment: '食費',
      occurred_date: new Date(2025, 5, 20), // 2025年6月20日
    },
  });

  // 1月の中で複数日のデータがある
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 80000,
      comment: '年金',
      occurred_date: new Date(2025, 5, 10), // 2025年6月10日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 40000,
      comment: '日用品',
      occurred_date: new Date(2025, 5, 15), // 2025年6月15日
    },
  });

  // 収入、支出それぞれ月初・月末のデータがある
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 150000,
      comment: '月初給料',
      occurred_date: new Date(2025, 5, 1), // 2025年6月1日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 90000,
      comment: '月初年金',
      occurred_date: new Date(2025, 5, 1), // 2025年6月1日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('住宅'),
      amount: 100000,
      comment: '月末住宅費',
      occurred_date: new Date(2025, 5, 30), // 2025年6月30日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('光熱費・通信費'),
      amount: 70000,
      comment: '月末光熱費',
      occurred_date: new Date(2025, 5, 30), // 2025年6月30日
    },
  });
}

// admin3: 2025年7月分 - 収入・支出両方
async function createAdmin3Dataset3(userId: number) {
  // マイナスパターン（月の合計収入・支出を計算した結果マイナスになる）
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 150000,
      comment: '給料',
      occurred_date: new Date(2025, 6, 20), // 2025年7月20日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 250000,
      comment: '食費',
      occurred_date: new Date(2025, 6, 20), // 2025年7月20日
    },
  });

  // 1月の中で複数日のデータがある
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 60000,
      comment: '年金',
      occurred_date: new Date(2025, 6, 10), // 2025年7月10日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 50000,
      comment: '日用品',
      occurred_date: new Date(2025, 6, 15), // 2025年7月15日
    },
  });

  // 全カテゴリー（収入）のデータ
  const incomeCategories = [
    '給料', '年金', 'おこづかい', '副業', '不動産所得', '一時所得', 'その他'
  ];
  for (let i = 0; i < incomeCategories.length; i++) {
    await prisma.budgetBook.create({
      data: {
        user_id: userId,
        type_id: 0,
        category_id: await getCategoryId(incomeCategories[i]),
        amount: (i + 1) * 20000,
        comment: `${incomeCategories[i]}のテスト`,
        occurred_date: new Date(2025, 6, 5 + i), // 2025年7月5日から
      },
    });
  }

  // 全カテゴリー（支出）のデータ
  const expenseCategories = [
    '食費', '日用品', '光熱費・通信費', '趣味', '医療保険', '交通費', '住宅', 'その他'
  ];
  for (let i = 0; i < expenseCategories.length; i++) {
    const categoryId = expenseCategories[i] === 'その他' 
      ? await getExpenseOtherCategoryId() 
      : await getCategoryId(expenseCategories[i]);
    
    await prisma.budgetBook.create({
      data: {
        user_id: userId,
        type_id: 1,
        category_id: categoryId,
        amount: (i + 1) * 15000,
        comment: `${expenseCategories[i]}のテスト`,
        occurred_date: new Date(2025, 6, 15 + i), // 2025年7月15日から
      },
    });
  }

  // 収入、支出それぞれ月初・月末のデータがある
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 180000,
      comment: '月初給料',
      occurred_date: new Date(2025, 6, 1), // 2025年7月1日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 100000,
      comment: '月初年金',
      occurred_date: new Date(2025, 6, 1), // 2025年7月1日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('住宅'),
      amount: 120000,
      comment: '月末住宅費',
      occurred_date: new Date(2025, 6, 31), // 2025年7月31日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('光熱費・通信費'),
      amount: 80000,
      comment: '月末光熱費',
      occurred_date: new Date(2025, 6, 31), // 2025年7月31日
    },
  });

  // 収入、支出それぞれに対して備考に記述がないデータがある
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 50000,
      comment: '',
      occurred_date: new Date(2025, 6, 25), // 2025年7月25日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 30000,
      comment: '',
      occurred_date: new Date(2025, 6, 25), // 2025年7月25日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('交通費'),
      amount: 8000,
      comment: '',
      occurred_date: new Date(2025, 6, 25), // 2025年7月25日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 15000,
      comment: '',
      occurred_date: new Date(2025, 6, 25), // 2025年7月25日
    },
  });

  // マイナスにするための追加支出
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('医療保険'),
      amount: 50000,
      comment: '追加医療保険費',
      occurred_date: new Date(2025, 6, 28), // 2025年7月28日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('趣味'),
      amount: 80000,
      comment: '追加趣味費',
      occurred_date: new Date(2025, 6, 29), // 2025年7月29日
    },
  });
  await prisma.budgetBook.create({
    data: {
      user_id: userId,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 30000,
      comment: '追加日用品費',
      occurred_date: new Date(2025, 6, 30), // 2025年7月30日
    },
  });
}

// 定期処理テスト用：削除対象データ（1年以上前のデータ）
export async function getOldDataForDeletion() {
  const admin1Id = await getUserId('admin1');
  const admin2Id = await getUserId('admin2');
  const admin3Id = await getUserId('admin3');
  const admin4Id = await getUserId('admin4');
  const admin5Id = await getUserId('admin5');

  const now = new Date();
  const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
  const thirteenMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 13, now.getDate());

  return [
    // 1年以上前のデータ（確実に削除対象）
    {
      user_id: admin1Id,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 30000,
      comment: '1年以上前の食費（削除対象）',
      occurred_date: thirteenMonthsAgo,
    },
    {
      user_id: admin1Id,
      type_id: 1,
      category_id: await getCategoryId('交通費'),
      amount: 15000,
      comment: '1年以上前の交通費（削除対象）',
      occurred_date: new Date(thirteenMonthsAgo.getFullYear(), thirteenMonthsAgo.getMonth(), thirteenMonthsAgo.getDate() - 10),
    },
    // 1年以上前のデータ（削除対象）
    {
      user_id: admin2Id,
      type_id: 0,
      category_id: await getCategoryId('給料'),
      amount: 200000,
      comment: '1年以上前の給料（削除対象）',
      occurred_date: new Date(thirteenMonthsAgo.getFullYear(), thirteenMonthsAgo.getMonth() - 3, thirteenMonthsAgo.getDate()),
    },
    {
      user_id: admin2Id,
      type_id: 1,
      category_id: await getCategoryId('日用品'),
      amount: 25000,
      comment: '1年以上前の日用品（削除対象）',
      occurred_date: new Date(thirteenMonthsAgo.getFullYear(), thirteenMonthsAgo.getMonth() - 6, thirteenMonthsAgo.getDate()),
    },
    // admin3の削除対象データ
    {
      user_id: admin3Id,
      type_id: 0,
      category_id: await getCategoryId('年金'),
      amount: 180000,
      comment: '1年以上前の年金（削除対象）',
      occurred_date: new Date(thirteenMonthsAgo.getFullYear(), thirteenMonthsAgo.getMonth() - 12, thirteenMonthsAgo.getDate()),
    },
    {
      user_id: admin3Id,
      type_id: 1,
      category_id: await getCategoryId('光熱費・通信費'),
      amount: 35000,
      comment: '1年以上前の光熱費（削除対象）',
      occurred_date: new Date(thirteenMonthsAgo.getFullYear(), thirteenMonthsAgo.getMonth() - 9, thirteenMonthsAgo.getDate()),
    },
    // 月末・月初のデータ（削除対象のぎりぎりのデータ）
    {
      user_id: admin1Id,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 2000,
      comment: '食費（削除対象-1年前月末）',
      occurred_date: new Date(oneYearAgo.getFullYear(), oneYearAgo.getMonth() - 1, 31), // 1年前の月末
    },
    {
      user_id: admin2Id,
      type_id: 1,
      category_id: await getCategoryId('交通費'),
      amount: 1500,
      comment: '交通費（削除対象-1年前月初）',
      occurred_date: new Date(oneYearAgo.getFullYear(), oneYearAgo.getMonth() - 1, 1), // 1年前の月初
    },
    // admin4, admin5の削除対象データ（大量データテスト用）
    {
      user_id: admin4Id,
      type_id: 1,
      category_id: await getCategoryId('食費'),
      amount: 4000,
      comment: 'admin4食費（削除対象-1年以上前）',
      occurred_date: new Date(thirteenMonthsAgo.getFullYear(), thirteenMonthsAgo.getMonth() - 8, thirteenMonthsAgo.getDate()),
    },
    {
      user_id: admin5Id,
      type_id: 1,
      category_id: await getCategoryId('交通費'),
      amount: 3500,
      comment: 'admin5交通費（削除対象-1年以上前）',
      occurred_date: new Date(thirteenMonthsAgo.getFullYear(), thirteenMonthsAgo.getMonth() - 5, thirteenMonthsAgo.getDate()),
    }
  ];
}

// 保持期間対象外のデータを作成する関数
async function createOldDataForDeletion() {
  console.log('Creating old data for deletion testing...');
  
  const oldData = await getOldDataForDeletion();
  
  for (const data of oldData) {
    await prisma.budgetBook.create({ data });
  }

  console.log('Old data for deletion testing created successfully!');
}

// 残存データ（1年以内のデータ）を返す関数
// 既存のseedデータから保持期間内のデータを直接取得
export async function getRetentionData() {
  // 既存のseedデータから保持期間内（1年以内）のデータを取得
  const now = new Date();
  const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
  
  // 既存のseedデータから保持期間内のデータを取得
  const existingData = await prisma.budgetBook.findMany({
    where: {
      occurred_date: {
        gte: oneYearAgo // 1年以内のデータ
      }
    },
    select: {
      user_id: true,
      type_id: true,
      category_id: true,
      amount: true,
      comment: true,
      occurred_date: true,
    }
  });
  
  return existingData;
}


export async function main() {
  try {
    console.log('Starting budget book seed data creation...');

    // 保持期間対象外のデータを最初に作成
    await createOldDataForDeletion();

    // admin1のデータ作成
    console.log('Creating data for admin1...');
    const admin1Id = await getUserId('admin1');

    // admin1: 2024年7月分 - 支出のみ
    await createAdmin1Dataset1(admin1Id);
    console.log('Created admin1 dataset 1 (2024年7月 - 支出のみ)');

    // admin1: 2025年4月分 - 収入のみ
    await createAdmin1Dataset2(admin1Id);
    console.log('Created admin1 dataset 2 (2025年4月 - 収入のみ)');

    // admin1: 2025年6月分 - 収入・支出両方
    await createAdmin1Dataset3(admin1Id);
    console.log('Created admin1 dataset 3 (2025年6月 - 収入・支出両方)');

    // admin2のデータ作成
    console.log('Creating data for admin2...');
    const admin2Id = await getUserId('admin2');

    // admin2: 2025年6月分 - 収入・支出両方
    await createAdmin2Dataset1(admin2Id);
    console.log('Created admin2 dataset 1 (2025年6月 - 収入・支出両方)');

    // admin2: 2025年7月分 - 収入・支出両方
    await createAdmin2Dataset2(admin2Id);
    console.log('Created admin2 dataset 2 (2025年7月 - 収入・支出両方)');

    // admin3のデータ作成
    console.log('Creating data for admin3...');
    const admin3Id = await getUserId('admin3');

    // admin3: 2025年4月分 - 収入・支出両方
    await createAdmin3Dataset1(admin3Id);
    console.log('Created admin3 dataset 1 (2025年4月 - 収入・支出両方)');

    // admin3: 2025年6月分 - 収入・支出両方
    await createAdmin3Dataset2(admin3Id);
    console.log('Created admin3 dataset 2 (2025年6月 - 収入・支出両方)');

    // admin3: 2025年7月分 - 収入・支出両方
    await createAdmin3Dataset3(admin3Id);
    console.log('Created admin3 dataset 3 (2025年7月 - 収入・支出両方)');

    console.log('Budget book seed data creation completed successfully!');
  } catch (error) {
    console.error('Error creating budget book seed data:', error);
    throw error;
  }
}

// 定期処理テスト用：大量家計簿データ（300件）を返す関数
export async function getLargeBudgetBookData() {
  const admin1Id = await getUserId('admin1');
  const admin2Id = await getUserId('admin2');
  const admin3Id = await getUserId('admin3');
  const admin4Id = await getUserId('admin4');
  const admin5Id = await getUserId('admin5');
  
  const now = new Date();
  const thirteenMonthsAgo = new Date(
    now.getFullYear(),
    now.getMonth() - 13,
    now.getDate()
  );
  const data = [];

  // admin1~5のユーザーIDを配列で管理
  const userIds = [admin1Id, admin2Id, admin3Id, admin4Id, admin5Id];
  
  // カテゴリIDを取得（削除対象データなので支出カテゴリを使用）
  const foodCategoryId = await getCategoryId('食費');
  const transportCategoryId = await getCategoryId('交通費');
  const entertainmentCategoryId = await getCategoryId('趣味');
  const utilityCategoryId = await getCategoryId('光熱費・通信費');
  const otherCategoryId = await getCategoryId('その他');
  
  const categoryIds = [foodCategoryId, transportCategoryId, entertainmentCategoryId, utilityCategoryId, otherCategoryId];

  for (let i = 1; i <= 300; i++) {
    const userId = userIds[i % 5]; // admin1~5を循環
    const categoryId = categoryIds[i % 5]; // カテゴリを循環

    data.push({
      user_id: userId,
      type_id: 1, // 支出
      category_id: categoryId,
      amount: 1000 + i * 10,
      comment: `大量データ${i}（削除対象）`,
      occurred_date: thirteenMonthsAgo, // 1年以上前のデータ（削除対象）
    });
  }

  return data;
}

// 定期処理テスト用：境界値テスト用データを返す関数
export async function getBoundaryTestData() {
  const admin1Id = await getUserId('admin1');
  const admin2Id = await getUserId('admin2');
  
  const now = new Date();
  const exactlyOneYearAgo = new Date(
    now.getFullYear() - 1,
    now.getMonth(),
    now.getDate()
  );
  const oneDayBefore = new Date(
    exactlyOneYearAgo.getTime() - 24 * 60 * 60 * 1000
  );
  const oneDayAfter = new Date(
    exactlyOneYearAgo.getTime() + 24 * 60 * 60 * 1000
  );

  const foodCategoryId = await getCategoryId('食費');

  return [
    {
      id: 'bb-boundary-before',
      user_id: admin1Id,
      type_id: 1,
      category_id: foodCategoryId,
      amount: 1000,
      comment: '1年前より1日古いデータ（削除対象）',
      occurred_date: oneDayBefore,
    },
    {
      id: 'bb-boundary-exact',
      user_id: admin1Id,
      type_id: 1,
      category_id: foodCategoryId,
      amount: 1000,
      comment: 'ちょうど1年前のデータ（削除対象）',
      occurred_date: exactlyOneYearAgo,
    },
    {
      id: 'bb-boundary-after',
      user_id: admin2Id,
      type_id: 1,
      category_id: foodCategoryId,
      amount: 1000,
      comment: '1年前より1日新しいデータ（保持対象）',
      occurred_date: oneDayAfter,
    },
  ];
}

// 定期処理テスト用：トランザクションテスト用データを返す関数
// 削除対象データは新規作成、保持対象データは既存seedデータを活用
export async function getTransactionTestData() {
  const admin1Id = await getUserId('admin1');
  
  const foodCategoryId = await getCategoryId('食費');
  const transportCategoryId = await getCategoryId('交通費');
  
  const now = new Date();
  const thirteenMonthsAgo = new Date(
    now.getFullYear(),
    now.getMonth() - 13,
    now.getDate()
  );

  return {
    // 削除対象データ（1年以上前）- 新規作成が必要
    deletionBudgetBooks: [
      {
        user_id: admin1Id,
        type_id: 1,
        category_id: foodCategoryId,
        amount: 5000,
        comment: 'トランザクションテスト用削除対象データ1',
        occurred_date: thirteenMonthsAgo,
      },
      {
        user_id: admin1Id,
        type_id: 1,
        category_id: transportCategoryId,
        amount: 3000,
        comment: 'トランザクションテスト用削除対象データ2',
        occurred_date: thirteenMonthsAgo,
      },
    ],
    // 保持対象データ（1年以内）- 既存seedデータを活用
    retentionBudgetBooks: await getExistingRetentionDataForTransaction(),
  };
}

// トランザクションテスト用：既存seedデータから保持対象データを取得
async function getExistingRetentionDataForTransaction() {
  // 既存のseedデータから保持期間内のデータを取得
  const now = new Date();
  const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
  
  // 既存のseedデータから保持期間内のデータを取得
  const existingData = await prisma.budgetBook.findMany({
    where: {
      occurred_date: {
        gte: oneYearAgo // 1年以内のデータ
      }
    },
    select: {
      user_id: true,
      type_id: true,
      category_id: true,
      amount: true,
      comment: true,
      occurred_date: true,
    },
    take: 4 // トランザクションテスト用に適切な件数に制限
  });
  
  return existingData;
}

// 直接実行された場合のみmainを呼び、prisma接続を閉じる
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
