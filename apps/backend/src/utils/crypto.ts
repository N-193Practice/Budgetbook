import { createCipheriv, createDecipheriv, randomBytes } from 'crypto';

/**
 * パスワード暗号化の処理の関数
 * AES-256-CBC による暗号化／復号化ユーティリティ
 * 使用には 64 文字の SECRET_KEY (16進数 → 32バイト) が必要
 * */

const algorithm = 'aes-256-cbc';
const keyHex = process.env.SECRET_KEY;

if (!keyHex || keyHex.length !== 64) {
  throw new Error('SECRET_KEY must be 64 hex characters (32 bytes)');
}

const key = Buffer.from(keyHex, 'hex');
const ivLength = 16;

/**
 * パスワード暗号化の関数(ユーザー新規作成時などに使用)
 * @param {string} text - 暗号化したい文字列（パスワード）
 * @returns {string} 暗号化された文字列（IV + 暗号文を : で結合）
 */
export const encrypt = (text: string): string => {
  const iv = randomBytes(ivLength);
  const cipher = createCipheriv(algorithm, key, iv);
  const encrypted = Buffer.concat([
    cipher.update(text, 'utf8'),
    cipher.final(),
  ]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
};

/**
 * パスワード復号化の関数(ユーザーログイン時などに使用)
 * @param {string} data - `encrypt` 関数の出力文字列（IV:暗号文の形式）
 * @returns {string} 復号された元の文字列（パスワードの平文）
 */
export const decrypt = (data: string): string => {
  const [ivHex, encryptedHex] = data.split(':');
  const iv = Buffer.from(ivHex, 'hex');
  const encryptedText = Buffer.from(encryptedHex, 'hex');
  const decipher = createDecipheriv(algorithm, key, iv);
  const decrypted = Buffer.concat([
    decipher.update(encryptedText),
    decipher.final(),
  ]);
  return decrypted.toString('utf8');
};
