/**
 * カテゴリIDから指定しているカテゴリの色を取得する関数
 * @param { number } number カテゴリID
 * @returns { string } TailwindCSSで扱う色情報を返す
 */
function getCategoryColor(number: number): string | null {
  switch (number) {
    case 0:
    case 7:
      return 'var(--color-category-red)';
    case 1:
    case 8:
      return 'var(--color-category-orange)';
    case 2:
    case 9:
      return 'var(--color-category-yellow)';
    case 3:
    case 10:
      return 'var(--color-category-green)';
    case 4:
    case 11:
      return 'var(--color-category-light-blue)';
    case 5:
    case 12:
      return 'var(--color-category-blue)';
    case 13:
      return 'var(--color-category-purple)';
    case 6:
    case 14:
      return 'var(--color-category-gray)';
    default:
      return null;
  }
}
export default getCategoryColor;
