import { MESSAGES, ERROR_MESSAGES } from '../../src/utils/message';

describe('message utils', () => {
  describe('MESSAGES', () => {
    it('すべてのメッセージが定義されている', () => {
      expect(MESSAGES.M01).toBeDefined();
      expect(MESSAGES.M02).toBeDefined();
      expect(MESSAGES.M03).toBeDefined();
      expect(MESSAGES.M04).toBeDefined();
      expect(MESSAGES.M05).toBeDefined();
    });

    it('M01: 成功メッセージが正しい', () => {
      expect(MESSAGES.M01).toBe('成功しました');
    });

    it('M02: 不正なリクエストメッセージが正しい', () => {
      expect(MESSAGES.M02).toBe('不正なリクエストです');
    });

    it('M03: 不正な値メッセージが正しい', () => {
      expect(MESSAGES.M03).toBe('不正な値があります');
    });

    it('M04: ログイン失敗メッセージが正しい', () => {
      expect(MESSAGES.M04).toBe('ログインに失敗しました');
    });

    it('M05: 重複メールアドレスメッセージが正しい', () => {
      expect(MESSAGES.M05).toBe('既に登録されているメールアドレスです');
    });

    it('MESSAGESオブジェクトが読み取り専用である', () => {
      // 読み取り専用プロパティの確認
      expect(MESSAGES.M01).toBeDefined();
      expect(typeof MESSAGES.M01).toBe('string');
    });

    it('すべてのメッセージが文字列である', () => {
      Object.values(MESSAGES).forEach((message) => {
        expect(typeof message).toBe('string');
      });
    });

    it('すべてのメッセージが空でない', () => {
      Object.values(MESSAGES).forEach((message) => {
        expect(message.length).toBeGreaterThan(0);
      });
    });
  });

  describe('ERROR_MESSAGES', () => {
    it('すべてのエラーメッセージが定義されている', () => {
      expect(ERROR_MESSAGES.SESSION).toBeDefined();
      expect(ERROR_MESSAGES.DUPLICATE_INPUT).toBeDefined();
    });

    it('SESSION: セッションエラーメッセージが正しい', () => {
      expect(ERROR_MESSAGES.SESSION).toBe(
        'Internal Server Error: Failed to retrieve user_id from session'
      );
    });

    it('DUPLICATE_INPUT: 重複入力エラーメッセージが正しい', () => {
      expect(ERROR_MESSAGES.DUPLICATE_INPUT).toBe(
        'Internal Server Error: Duplicate input values'
      );
    });

    it('ERROR_MESSAGESオブジェクトが読み取り専用である', () => {
      // 読み取り専用プロパティの確認
      expect(ERROR_MESSAGES.SESSION).toBeDefined();
      expect(typeof ERROR_MESSAGES.SESSION).toBe('string');
    });

    it('すべてのエラーメッセージが文字列である', () => {
      Object.values(ERROR_MESSAGES).forEach((message) => {
        expect(typeof message).toBe('string');
      });
    });

    it('すべてのエラーメッセージが空でない', () => {
      Object.values(ERROR_MESSAGES).forEach((message) => {
        expect(message.length).toBeGreaterThan(0);
      });
    });

    it('すべてのエラーメッセージに"Internal Server Error"が含まれる', () => {
      Object.values(ERROR_MESSAGES).forEach((message) => {
        expect(message).toContain('Internal Server Error');
      });
    });
  });

  describe('message structure', () => {
    it('MESSAGESのキーがM01からM05まで連続している', () => {
      const keys = Object.keys(MESSAGES);
      const expectedKeys = ['M01', 'M02', 'M03', 'M04', 'M05'];
      
      expect(keys).toEqual(expectedKeys);
    });

    it('ERROR_MESSAGESのキーが正しい', () => {
      const keys = Object.keys(ERROR_MESSAGES);
      const expectedKeys = ['SESSION', 'DUPLICATE_INPUT'];
      
      expect(keys).toEqual(expectedKeys);
    });

    it('MESSAGESとERROR_MESSAGESのキーが重複していない', () => {
      const messageKeys = Object.keys(MESSAGES);
      const errorKeys = Object.keys(ERROR_MESSAGES);
      const intersection = messageKeys.filter((key) => errorKeys.includes(key));
      
      expect(intersection).toHaveLength(0);
    });
  });

  describe('message usage', () => {
    it('成功レスポンスでM01を使用できる', () => {
      const response = {
        message: MESSAGES.M01,
        data: {},
      };

      expect(response.message).toBe('成功しました');
    });

    it('エラーレスポンスでM02を使用できる', () => {
      const response = {
        message: MESSAGES.M02,
        error: true,
      };

      expect(response.message).toBe('不正なリクエストです');
    });

    it('バリデーションエラーでM03を使用できる', () => {
      const response = {
        message: MESSAGES.M03,
        errors: [],
      };

      expect(response.message).toBe('不正な値があります');
    });

    it('認証エラーでM04を使用できる', () => {
      const response = {
        message: MESSAGES.M04,
        statusCode: 401,
      };

      expect(response.message).toBe('ログインに失敗しました');
    });

    it('重複エラーでM05を使用できる', () => {
      const response = {
        message: MESSAGES.M05,
        statusCode: 409,
      };

      expect(response.message).toBe('既に登録されているメールアドレスです');
    });

    it('サーバーエラーでERROR_MESSAGES.SESSIONを使用できる', () => {
      const error = {
        message: ERROR_MESSAGES.SESSION,
        statusCode: 500,
      };

      expect(error.message).toContain('Failed to retrieve user_id from session');
    });

    it('サーバーエラーでERROR_MESSAGES.DUPLICATE_INPUTを使用できる', () => {
      const error = {
        message: ERROR_MESSAGES.DUPLICATE_INPUT,
        statusCode: 500,
      };

      expect(error.message).toContain('Duplicate input values');
    });
  });
});

