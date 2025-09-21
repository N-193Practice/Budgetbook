import prisma from '../../src/config/prisma';

// 削除対象のログデータ（1年以上前のデータ）を返す関数
// 1年間で48件程度貯まるログデータの削除対象（48件）を生成
export async function getOldLogDataForDeletion() {
  const now = new Date();
  const thirteenMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 13, now.getDate());
  const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

  // 1年間で48件程度のログデータを生成（月4件程度）
  const data = [];
  
  // 削除対象期間（1年以上前〜1年前）のログデータを生成
  for (let i = 0; i < 48; i++) {
    const year = thirteenMonthsAgo.getFullYear();
    const month = thirteenMonthsAgo.getMonth() + Math.floor(i / 4); // 4件ごとに月を進める
    const day = (i % 4) * 7 + 1; // 各月の1, 8, 15, 22日
    
    // 月が12を超えた場合の調整
    const adjustedYear = year + Math.floor(month / 12);
    const adjustedMonth = month % 12;
    
    const createdDate = new Date(adjustedYear, adjustedMonth, day);
    
    data.push({
      level: i % 2 === 0 ? 'info' as const : 'error' as const,
      message: `${adjustedYear}年${adjustedMonth + 1}月${day}日の${i % 2 === 0 ? '定期処理ログ' : 'エラーログ'}（削除対象）`,
      status: i % 2 === 0 ? 'completed' : 'failed',
      created_at: createdDate,
    });
  }
  
  return data;
}

// 保持対象のログデータ（1年以内のデータ）を返す関数
// 1年以内のログデータを新規作成
export async function getRetentionLogData() {
  const now = new Date();
  const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
  
  // 1年以内のログデータを生成（月2件程度）
  const data = [];
  
  // 保持対象期間（1年以内）のログデータを生成
  for (let i = 0; i < 24; i++) {
    const year = now.getFullYear();
    const month = now.getMonth() - Math.floor(i / 2); // 2件ごとに月を戻す
    const day = (i % 2) * 15 + 1; // 各月の1日、16日
    
    // 月が0未満になった場合の調整
    const adjustedYear = year + Math.floor(month / 12);
    const adjustedMonth = ((month % 12) + 12) % 12;
    
    const createdDate = new Date(adjustedYear, adjustedMonth, day);
    
    // 1年以内のデータのみを生成
    if (createdDate >= oneYearAgo) {
      data.push({
        level: i % 2 === 0 ? 'info' as const : 'error' as const,
        message: `${adjustedYear}年${adjustedMonth + 1}月${day}日の${i % 2 === 0 ? '定期処理ログ' : 'エラーログ'}（保持対象）`,
        status: i % 2 === 0 ? 'completed' : 'failed',
        created_at: createdDate,
      });
    }
  }
  
  return data;
}


// 境界値テスト用のログデータを返す関数
export async function getBoundaryLogData() {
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

  return [
    {
      id: 'log-boundary-before',
      level: 'info' as const,
      message: '1年前より1日古いログ（削除対象）',
      status: 'completed',
      created_at: oneDayBefore,
    },
    {
      id: 'log-boundary-exact',
      level: 'error' as const,
      message: 'ちょうど1年前のログ（削除対象）',
      status: 'failed',
      created_at: exactlyOneYearAgo,
    },
    {
      id: 'log-boundary-after',
      level: 'info' as const,
      message: '1年前より1日新しいログ（保持対象）',
      status: 'completed',
      created_at: oneDayAfter,
    },
  ];
}

// トランザクションテスト用のログデータを返す関数
export async function getTransactionLogData() {
  const now = new Date();
  const thirteenMonthsAgo = new Date(
    now.getFullYear(),
    now.getMonth() - 13,
    now.getDate()
  );
  const sixMonthsAgo = new Date(
    now.getFullYear(),
    now.getMonth() - 6,
    now.getDate()
  );

  return {
    // 削除対象ログデータ（1年以上前）
    deletionLogs: [
      {
        level: 'info' as const,
        message: 'トランザクションテスト用削除対象ログ1',
        status: 'completed',
        created_at: thirteenMonthsAgo,
      },
      {
        level: 'error' as const,
        message: 'トランザクションテスト用削除対象ログ2',
        status: 'failed',
        created_at: thirteenMonthsAgo,
      },
    ],
    // 保持対象ログデータ（6ヶ月前）
    retentionLogs: [
      {
        level: 'info' as const,
        message: 'トランザクションテスト用保持対象ログ1',
        status: 'completed',
        created_at: sixMonthsAgo,
      },
      {
        level: 'error' as const,
        message: 'トランザクションテスト用保持対象ログ2',
        status: 'failed',
        created_at: sixMonthsAgo,
      },
    ],
  };
}

// 削除対象のログデータを作成する関数
async function createOldLogDataForDeletion() {
  console.log('Creating old log data for deletion testing...');
  
  const oldLogData = await getOldLogDataForDeletion();
  
  for (const data of oldLogData) {
    await prisma.deleteLog.create({ data });
  }

  console.log('Old log data for deletion testing created successfully!');
}

// 保持対象のログデータを作成する関数
async function createRetentionLogData() {
  console.log('Creating retention log data...');
  
  const retentionLogData = await getRetentionLogData();
  
  for (const data of retentionLogData) {
    await prisma.deleteLog.create({ data });
  }

  console.log('Retention log data created successfully!');
}

export async function main() {
  try {
    console.log('Starting log seed data creation...');

    // 削除対象のログデータを最初に作成
    await createOldLogDataForDeletion();

    // 保持対象のログデータを作成
    await createRetentionLogData();

    console.log('Log seed data creation completed successfully!');
  } catch (error) {
    console.error('Error creating log seed data:', error);
    throw error;
  }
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