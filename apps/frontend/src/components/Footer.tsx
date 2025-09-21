import { type JSX } from 'react';
/**
 * フッターコンポーネント
 * @returns {JSX.Element} フッターコンポーネント
 */
function Footer(): JSX.Element {
  return (
    <footer
      className={`col-[1/3] bg-primary text-white flex justify-center items-center leading-none py-[clamp(8px,2.66vw,20px)] sm:py-[clamp(2px,0.52vw,10px)]`}
    >
      <small className="text-[clamp(8px,2.66vw,20px)] sm:text-[clamp(8px,0.833vw,16px)]">
        &copy;2025 demo_budget_manager
      </small>
    </footer>
  );
}

export default Footer;
