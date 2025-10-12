import { PrismaClient } from '../generated';

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
  // Supabase用の接続プール設定
  ...(process.env.NODE_ENV === 'production' && {
    connectionLimit: 1, // Vercelの制限に合わせる
  }),
});

export default prisma;
