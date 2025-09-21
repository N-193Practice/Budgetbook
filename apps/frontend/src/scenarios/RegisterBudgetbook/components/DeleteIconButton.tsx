import type { JSX, ReactEventHandler } from 'react';
import RedTrushIcon from '../../../assets/RedTrushIcon.svg';

/**
 * 削除アイコンボタン
 * @param { ReactEventHandler } onClick onClickイベント
 * @returns {JSX.Element } 削除アイコンボタン
 */

function DeleteIconButton({
  onClick,
}: {
  onClick: ReactEventHandler;
}): JSX.Element {
  return (
    <div
      onClick={onClick}
      className="col-[3/4] row-[2/3] sm:ms-auto cursor-pointer w-[clamp(10px,4.933vw,37px)] sm:w-[clamp(20px,1.93vw,37px)] h-[clamp(1.2vh,3.133vw,3.45vh)] sm:h-[clamp(20px,2.4vw,4.26vh)]"
    >
      <img
        src={RedTrushIcon}
        alt="削除ボタン"
        width="37"
        height="46"
        className="sm:w-full sm:h-full"
      />
    </div>
  );
}

export default DeleteIconButton;
