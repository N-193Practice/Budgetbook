import { getDateInJapanTime } from '../../utils/getDateInJapanTime';

describe('getDateInJapanTime', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('正常終了:現在の日本時間取得', () => {
    test('Date型・現日本時刻、ja-JP/Asia-Tokyoの文字列が得られる', () => {
      /* テスト手順:
       * 1. 固定時刻を設定（2024-06-15 12:00:00 UTC）
       * 2. getDateInJapanTime()を実行
       * 3. 返り値がDateオブジェクトであることを確認
       * 4. 返り値の時刻が有効な値（NaNでない）であることを確認
       * 5. 日本時間（Asia/Tokyo）で取得されていることを確認
       */

      // 固定時刻を設定（UTC: 2024-06-15 12:00:00）
      const fixedTime = new Date('2024-06-15T12:00:00.000Z');
      jest.setSystemTime(fixedTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = fixedTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);
    });
  });

  describe('正常終了:うるう年', () => {
    test('うるう年の2月29日が正しく処理される', () => {
      /* テスト手順:
       * 1. うるう年の日付（2024-02-29 12:00:00 UTC）を固定時刻として設定
       * 2. getDateInJapanTime()を実行
       * 3. 返り値がDateオブジェクトであることを確認
       * 4. 返り値の時刻が有効な値であることを確認
       * 5. うるう年の日付が正しく処理されていることを確認
       */

      // うるう年の日付でテスト（UTC: 2024-02-29 12:00:00）
      const leapYearTime = new Date('2024-02-29T12:00:00.000Z');
      jest.setSystemTime(leapYearTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = leapYearTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);

      // うるう年の日付が正しく処理されていることを確認
      expect(resultJapanTime).toContain('2024');
      expect(resultJapanTime).toContain('2');
      expect(resultJapanTime).toContain('29');
    });
  });

  describe('正常終了:年末年始', () => {
    test('年末期間中の時刻が正しく処理される', () => {
      /* テスト手順:
       * 1. 年末の日付（2024-12-31 23:59:59 UTC）を固定時刻として設定
       * 2. getDateInJapanTime()を実行
       * 3. 返り値がDateオブジェクトであることを確認
       * 4. 返り値の時刻が有効な値であることを確認
       * 5. 年末の日付が正しく処理されていることを確認
       */

      // 年末の日付でテスト（UTC: 2024-12-31 23:59:59）
      const yearEndTime = new Date('2024-12-31T23:59:59.000Z');
      jest.setSystemTime(yearEndTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = yearEndTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);

      // 年末の日付が正しく処理されていることを確認（UTC 23:59:59は日本時間で翌日になる）
      expect(resultJapanTime).toContain('2025');
      expect(resultJapanTime).toContain('1');
      expect(resultJapanTime).toContain('1');
    });

    test('年始の日付が正しく処理される', () => {
      /* テスト手順:
       * 1. 日本時間の年始（2024-01-01 00:00:00 JST）を固定時刻として設定
       *    ※ UTC: 2023-12-31T15:00:00.000Z → JST: 2024/1/1 0:00:00
       * 2. getDateInJapanTime()を実行
       * 3. 返り値がDateオブジェクトであることを確認
       * 4. 返り値の時刻が有効な値であることを確認
       * 5. 日本時間の年始0:00が正しく処理されていることを確認
       */

      // 日本時間の年始0:00をテスト（UTC: 2023-12-31 15:00:00）
      const yearStartTime = new Date('2023-12-31T15:00:00.000Z');
      jest.setSystemTime(yearStartTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = yearStartTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);

      // 日本時間の年始0:00が正しく処理されていることを確認
      expect(resultJapanTime).toContain('2024');
      expect(resultJapanTime).toContain('1');
      expect(resultJapanTime).toContain('1');
      expect(resultJapanTime).toContain('0:00:00'); // 日本時間の0:00を確認
    });
  });

  describe('正常終了:月初月末', () => {
    test('月初の日付が正しく処理される', () => {
      /* テスト手順:
       * 1. 日本時間の月初（2024-06-01 00:00:00 JST）を固定時刻として設定
       *    ※ UTC: 2024-05-31T15:00:00.000Z → JST: 2024/6/1 0:00:00
       * 2. getDateInJapanTime()を実行
       * 3. 返り値がDateオブジェクトであることを確認
       * 4. 返り値の時刻が有効な値であることを確認
       * 5. 日本時間の月初0:00が正しく処理されていることを確認
       */

      // 日本時間の月初0:00をテスト（UTC: 2024-05-31 15:00:00）
      const monthStartTime = new Date('2024-05-31T15:00:00.000Z');
      jest.setSystemTime(monthStartTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = monthStartTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);

      // 日本時間の月初0:00が正しく処理されていることを確認
      expect(resultJapanTime).toContain('2024');
      expect(resultJapanTime).toContain('6');
      expect(resultJapanTime).toContain('1');
      expect(resultJapanTime).toContain('0:00:00'); // 日本時間の0:00を確認
    });

    test('実際の月初0:00実行シナリオ（定期処理想定）', () => {
      /* テスト手順:
       * 1. 実際の定期処理で想定される月初0:00（日本時間）を設定
       * 2. getDateInJapanTime()を実行して現在時刻を取得
       * 3. 取得した時刻が日本時間の月初0:00であることを確認
       * 4. 定期処理の実行タイミングとして適切であることを確認
       */

      // 実際の定期処理で想定される月初0:00（日本時間）
      // 例: 2024年6月1日 0:00:00 JST
      const monthlyProcessTime = new Date('2024-05-31T15:00:00.000Z'); // UTC 15:00 = JST 0:00
      jest.setSystemTime(monthlyProcessTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = monthlyProcessTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);

      // 定期処理の実行タイミングとして適切であることを確認
      expect(resultJapanTime).toContain('2024');
      expect(resultJapanTime).toContain('6');
      expect(resultJapanTime).toContain('1');
      expect(resultJapanTime).toContain('0:00:00'); // 日本時間の0:00
      
      // より詳細な時刻確認（定期処理の実行条件）
      const resultDate = new Date(result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' }));
      expect(resultDate.getHours()).toBe(0); // 日本時間の0時
      expect(resultDate.getMinutes()).toBe(0); // 0分
      expect(resultDate.getSeconds()).toBe(0); // 0秒
    });

    test('月末の日付が正しく処理される', () => {
      /* テスト手順:
       * 1. 月末の日付（2024-04-30 23:59:59 UTC）を固定時刻として設定
       * 2. getDateInJapanTime()を実行
       * 3. 返り値がDateオブジェクトであることを確認
       * 4. 返り値の時刻が有効な値であることを確認
       * 5. 月末の日付が正しく処理されていることを確認
       */

      // 月末の日付でテスト（UTC: 2024-04-30 23:59:59）
      const monthEndTime = new Date('2024-04-30T23:59:59.000Z');
      jest.setSystemTime(monthEndTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = monthEndTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);

      // 月末の日付が正しく処理されていることを確認（UTC 23:59:59は日本時間で翌日になる）
      expect(resultJapanTime).toContain('2024');
      expect(resultJapanTime).toContain('5');
      expect(resultJapanTime).toContain('1');
    });
  });

  describe('正常終了:日替わり', () => {
    test('日の切り替わりの時刻が正しく処理される', () => {
      /* テスト手順:
       * 1. 日替わりの時刻（2024-06-15 23:59:59 UTC）を固定時刻として設定
       * 2. getDateInJapanTime()を実行
       * 3. 返り値がDateオブジェクトであることを確認
       * 4. 返り値の時刻が有効な値であることを確認
       * 5. 日替わりの時刻が正しく処理されていることを確認
       */

      // 日替わりの時刻でテスト（UTC: 2024-06-15 23:59:59）
      const dayChangeTime = new Date('2024-06-15T23:59:59.000Z');
      jest.setSystemTime(dayChangeTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = dayChangeTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);

      // 日替わりの時刻が正しく処理されていることを確認（UTC 23:59:59は日本時間で翌日になる）
      expect(resultJapanTime).toContain('2024');
      expect(resultJapanTime).toContain('6');
      expect(resultJapanTime).toContain('16');
    });

    test('深夜0時の時刻が正しく処理される', () => {
      /* テスト手順:
       * 1. 深夜0時の時刻（2024-06-16 00:00:00 UTC）を固定時刻として設定
       * 2. getDateInJapanTime()を実行
       * 3. 返り値がDateオブジェクトであることを確認
       * 4. 返り値の時刻が有効な値であることを確認
       * 5. 深夜0時の時刻が正しく処理されていることを確認
       */

      // 深夜0時の時刻でテスト（UTC: 2024-06-16 00:00:00）
      const midnightTime = new Date('2024-06-16T00:00:00.000Z');
      jest.setSystemTime(midnightTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = midnightTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);

      // 深夜0時の時刻が正しく処理されていることを確認
      expect(resultJapanTime).toContain('2024');
      expect(resultJapanTime).toContain('6');
      expect(resultJapanTime).toContain('16');
    });
  });

  describe('境界値テスト', () => {
    test('夏時間期間中の時刻が正しく処理される（日本では夏時間なし）', () => {
      /* テスト手順:
       * 1. 夏時間期間中の日付（2024-07-15 12:00:00 UTC）を固定時刻として設定
       * 2. getDateInJapanTime()を実行
       * 3. 返り値がDateオブジェクトであることを確認
       * 4. 返り値の時刻が有効な値であることを確認
       * 5. 日本時間で正しく処理されていることを確認
       * 注意: 日本ではサマータイムが廃止されているため、通常の時刻処理を確認
       */

      // 夏時間期間中の日付でテスト（UTC: 2024-07-15 12:00:00）
      const summerTime = new Date('2024-07-15T12:00:00.000Z');
      jest.setSystemTime(summerTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = summerTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);

      // 夏時間期間中の日付が正しく処理されていることを確認
      expect(resultJapanTime).toContain('2024');
      expect(resultJapanTime).toContain('7');
      expect(resultJapanTime).toContain('15');
    });

    test('冬時間期間中の時刻が正しく処理される', () => {
      /* テスト手順:
       * 1. 冬時間期間中の日付（2024-12-15 12:00:00 UTC）を固定時刻として設定
       * 2. getDateInJapanTime()を実行
       * 3. 返り値がDateオブジェクトであることを確認
       * 4. 返り値の時刻が有効な値であることを確認
       * 5. 冬時間期間中の日付が正しく処理されていることを確認
       */

      // 冬時間期間中の日付でテスト（UTC: 2024-12-15 12:00:00）
      const winterTime = new Date('2024-12-15T12:00:00.000Z');
      jest.setSystemTime(winterTime);

      const result = getDateInJapanTime();

      // 結果を確認
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).not.toBeNaN();

      // 日本時間での比較（toLocaleString同士で比較）
      const expectedJapanTime = winterTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      const resultJapanTime = result.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });
      expect(resultJapanTime).toBe(expectedJapanTime);

      // 冬時間期間中の日付が正しく処理されていることを確認
      expect(resultJapanTime).toContain('2024');
      expect(resultJapanTime).toContain('12');
      expect(resultJapanTime).toContain('15');
    });
  });

  describe('エラーハンドリング', () => {
    test('無効な日付が渡された場合の処理', () => {
      /* テスト手順:
       * 1. 無効な日付（NaN）を固定時刻として設定
       * 2. getDateInJapanTime()を実行
       * 3. エラーが適切に処理されることを確認
       */

      // 無効な日付でテスト
      const invalidTime = new Date('invalid-date');
      jest.setSystemTime(invalidTime);

      // 無効な日付でもエラーが発生しないことを確認（実装による）
      const result = getDateInJapanTime();

      // 結果を確認（実装によっては無効な日付でも何らかの値を返す可能性がある）
      expect(result).toBeInstanceOf(Date);
    });
  });
});




