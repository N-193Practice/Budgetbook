import { encrypt, decrypt } from '../../src/utils/crypto';

describe('crypto utils', () => {
  // テスト用のSECRET_KEYを設定
  const originalSecretKey = process.env.SECRET_KEY;

  beforeAll(() => {
    // 64文字の16進数文字列（32バイト）
    process.env.SECRET_KEY = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';
  });

  afterAll(() => {
    process.env.SECRET_KEY = originalSecretKey;
  });

  describe('encrypt', () => {
    it('文字列を暗号化できる', () => {
      const plainText = 'password123';
      const encrypted = encrypt(plainText);

      expect(encrypted).toBeDefined();
      expect(typeof encrypted).toBe('string');
      expect(encrypted.length).toBeGreaterThan(0);
    });

    it('暗号化結果にIVと暗号文がコロンで結合されている', () => {
      const plainText = 'password123';
      const encrypted = encrypt(plainText);

      expect(encrypted).toContain(':');
      const parts = encrypted.split(':');
      expect(parts).toHaveLength(2);
    });

    it('同じ平文でも毎回異なる暗号文が生成される（IVがランダム）', () => {
      const plainText = 'password123';
      const encrypted1 = encrypt(plainText);
      const encrypted2 = encrypt(plainText);

      expect(encrypted1).not.toBe(encrypted2);
    });

    it('空文字列を暗号化できる', () => {
      const encrypted = encrypt('');
      expect(encrypted).toBeDefined();
      expect(encrypted).toContain(':');
    });

    it('長い文字列を暗号化できる', () => {
      const longText = 'a'.repeat(1000);
      const encrypted = encrypt(longText);

      expect(encrypted).toBeDefined();
      expect(encrypted).toContain(':');
    });

    it('特殊文字を含む文字列を暗号化できる', () => {
      const specialText = '!@#$%^&*()_+-=[]{}|;:,.<>?';
      const encrypted = encrypt(specialText);

      expect(encrypted).toBeDefined();
      expect(encrypted).toContain(':');
    });

    it('日本語を暗号化できる', () => {
      const japaneseText = 'パスワード１２３';
      const encrypted = encrypt(japaneseText);

      expect(encrypted).toBeDefined();
      expect(encrypted).toContain(':');
    });
  });

  describe('decrypt', () => {
    it('暗号化した文字列を復号化できる', () => {
      const plainText = 'password123';
      const encrypted = encrypt(plainText);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(plainText);
    });

    it('空文字列の暗号化・復号化ができる', () => {
      const plainText = '';
      const encrypted = encrypt(plainText);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(plainText);
    });

    it('長い文字列の暗号化・復号化ができる', () => {
      const plainText = 'a'.repeat(1000);
      const encrypted = encrypt(plainText);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(plainText);
    });

    it('特殊文字を含む文字列の暗号化・復号化ができる', () => {
      const plainText = '!@#$%^&*()_+-=[]{}|;:,.<>?';
      const encrypted = encrypt(plainText);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(plainText);
    });

    it('日本語の暗号化・復号化ができる', () => {
      const plainText = 'パスワード１２３';
      const encrypted = encrypt(plainText);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(plainText);
    });

    it('数字を含む文字列の暗号化・復号化ができる', () => {
      const plainText = 'password1234567890';
      const encrypted = encrypt(plainText);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(plainText);
    });

    it('改行を含む文字列の暗号化・復号化ができる', () => {
      const plainText = 'line1\nline2\nline3';
      const encrypted = encrypt(plainText);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(plainText);
    });

    it('不正な形式の暗号文で復号化エラーが発生する', () => {
      expect(() => decrypt('invalid:format')).toThrow();
    });

    it('空文字列で復号化エラーが発生する', () => {
      expect(() => decrypt('')).toThrow();
    });

    it('コロンのみの文字列で復号化エラーが発生する', () => {
      expect(() => decrypt(':')).toThrow();
    });
  });

  describe('encrypt and decrypt integration', () => {
    it('複数の文字列を連続して暗号化・復号化できる', () => {
      const texts = ['password1', 'password2', 'password3'];
      const encrypted = texts.map((text) => encrypt(text));
      const decrypted = encrypted.map((enc) => decrypt(enc));

      expect(decrypted).toEqual(texts);
    });

    it('暗号化と復号化を繰り返しても元の値が保持される', () => {
      const plainText = 'password123';
      
      let encrypted = encrypt(plainText);
      let decrypted = decrypt(encrypted);
      expect(decrypted).toBe(plainText);

      encrypted = encrypt(decrypted);
      decrypted = decrypt(encrypted);
      expect(decrypted).toBe(plainText);
    });
  });
});



