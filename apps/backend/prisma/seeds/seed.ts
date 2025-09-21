import prisma from '../../src/config/prisma';

async function main() {
  //テーブル初期化
  await prisma.category.deleteMany();
  await prisma.type.deleteMany();

  //Typeテーブルマスタデータ
  await prisma.type.create({
    data: {
      type: '収入',
      id: 0,
    },
  });
  await prisma.type.create({
    data: {
      type: '支出',
      id: 1,
    },
  });

  //Categoryテーブルマスタデータ
  await prisma.category.deleteMany();
  await prisma.category.create({
    data: {
      id: 0,
      type_id: 0,
      category: '給料',
    },
  });
  await prisma.category.create({
    data: {
      id: 1,
      type_id: 0,
      category: '年金',
    },
  });
  await prisma.category.create({
    data: {
      id: 2,
      type_id: 0,
      category: 'おこづかい',
    },
  });
  await prisma.category.create({
    data: {
      id: 3,
      type_id: 0,
      category: '副業',
    },
  });
  await prisma.category.create({
    data: {
      id: 4,
      type_id: 0,
      category: '不動産所得',
    },
  });
  await prisma.category.create({
    data: {
      id: 5,
      type_id: 0,
      category: '一時所得',
    },
  });
  await prisma.category.create({
    data: {
      id: 6,
      type_id: 0,
      category: 'その他',
    },
  });
  await prisma.category.create({
    data: {
      id: 7,
      type_id: 1,
      category: '食費',
    },
  });
  await prisma.category.create({
    data: {
      id: 8,
      type_id: 1,
      category: '日用品',
    },
  });
  await prisma.category.create({
    data: {
      id: 9,
      type_id: 1,
      category: '光熱費・通信費',
    },
  });
  await prisma.category.create({
    data: {
      id: 10,
      type_id: 1,
      category: '趣味',
    },
  });
  await prisma.category.create({
    data: {
      id: 11,
      type_id: 1,
      category: '医療保険',
    },
  });
  await prisma.category.create({
    data: {
      id: 12,
      type_id: 1,
      category: '交通費',
    },
  });
  await prisma.category.create({
    data: {
      id: 13,
      type_id: 1,
      category: '住宅',
    },
  });
  await prisma.category.create({
    data: {
      id: 14,
      type_id: 1,
      category: 'その他',
    },
  });

  console.log('Seed data inserted successfully.');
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
