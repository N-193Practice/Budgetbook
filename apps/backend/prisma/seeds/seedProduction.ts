import prisma from '../../src/config/prisma';

/**
 * 本番環境用のシードスクリプト
 * admin ユーザーのみを作成（既存データは保持）
 */
async function main() {
  console.log('Starting production database seeding...');
  console.log('⚠️  This will only add admin users if they do not exist.');
  console.log('⚠️  Existing data will NOT be deleted.');

  // 既存のユーザーをチェック
  const existingUsers = await prisma.user.findMany({
    where: {
      email: {
        in: [
          'admin1@example.com',
          'admin2@example.com',
          'admin3@example.com',
          'admin4@example.com',
          'admin5@example.com'
        ]
      }
    }
  });
  
  // 既に存在する場合はスキップ
  if (existingUsers.length === 5) {
    console.log('✅ All admin users already exist. Skipping.');
    return;
  }
  
  console.log(`Found ${existingUsers.length} existing admin users. Creating ${5 - existingUsers.length} new users...`);
  
  // 存在しないユーザーのみ作成
  const existingEmails = existingUsers.map(u => u.email);
  const usersToCreate = [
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
    {
      user_name: 'admin4',
      email: 'admin4@example.com',
      password_hash:
        'a47bd99d3fe9506a12122154c842560c:389dc4ebd21e12c2774a2de2fa52e763',
    },
    {
      user_name: 'admin5',
      email: 'admin5@example.com',
      password_hash:
        'f86a7d5c3cfb307bc1e45666b6b84b00:345771ca9cf01a23ce42f284eaae4066',
    },
  ].filter(u => !existingEmails.includes(u.email));
  
  if (usersToCreate.length > 0) {
    await prisma.user.createMany({
      data: usersToCreate,
    });
    console.log(`✅ Created ${usersToCreate.length} admin users successfully.`);
  } else {
    console.log('✅ No new users to create.');
  }
  
  console.log('\n📋 Admin Users (Passwords):');
  console.log('  - admin1@example.com → password: admin1dayo');
  console.log('  - admin2@example.com → password: admin2dayo');
  console.log('  - admin3@example.com → password: admin3dayo');
  console.log('  - admin4@example.com → password: admin4dayo');
  console.log('  - admin5@example.com → password: admin5dayo');
  console.log('\n⚠️  Please change these passwords in production!');
}

// 実行
main()
  .then(() => {
    console.log('\n✅ Production database seeding completed successfully.');
  })
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

