export const VALIDATE_MESSAGES = {
  MAILADDRESS: {
    LENGTH_ERROR: 'メールアドレスは254文字までになります',
    FORMAT_ERROR: 'メールアドレスの形式のみ入力できます',
  },
  PASSWORD: {
    LENGTH_ERROR: 'パスワードは8文字以上32文字未満になります',
  },
  USER: {
    LENGTH_ERROR: 'ユーザー名は10文字までになります',
    FORMAT_ERROR: '先頭と末尾の文字に空白は入力できません',
  },
  AMMOUNT: {
    TYPE_ERROR: '数字のみ入力できます',
    EXPRESSION_ERROR: '2桁以上の場合、先頭は0以外で入力してください',
    LENGTH_ERROR: '7桁まで入力できます',
  },
  COMMENT: {
    LENGTH_ERROR: '16文字まで入力できます',
  },
} as const;
