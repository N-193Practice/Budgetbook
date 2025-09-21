import prisma from '../../src/config/prisma';
import { main as seedUser } from './seedUser';
import { main as seedBudgetbook } from './seedBudgetbook';

async function main() {
  console.log('Starting integrated database seeding...');

  // テーブル初期化（外部キー制約を考慮した順序）
  console.log('Clearing existing data...');

  // SQLクエリでより確実にデータを削除（UserとBudgetbookのみ）
  await prisma.$executeRaw`TRUNCATE TABLE "BudgetBook" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "User" CASCADE`;

  // シーケンスをリセット
  await prisma.$executeRaw`ALTER SEQUENCE "User_id_seq" RESTART WITH 1`;
  await prisma.$executeRaw`ALTER SEQUENCE "BudgetBook_id_seq" RESTART WITH 1`;

  // ユーザーデータの作成
  console.log('Creating user data...');
  await seedUser();

  // 家計簿データの作成
  console.log('Creating budget book data...');
  await seedBudgetbook();

  console.log('All integrated seed data inserted successfully.');
}

//呼び出し
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
