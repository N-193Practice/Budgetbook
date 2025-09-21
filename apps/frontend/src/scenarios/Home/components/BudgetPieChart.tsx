import { useState, useEffect, useRef, type JSX } from 'react';
import { PieChart, Pie, Cell } from 'recharts';

/**
 * typeについて
 * 親コンポーネントからのprops情報
 * @typedef { Object } BudgetPieChartProps
 * @property { Array<{ name: string; value: number; color: string }> } data - グラフに表示するデータ
 */
type BudgetPieChartProps = {
  data: { name: string; value: number; color: string }[];
};

/**
 * 家計の収支を円グラフで表示するコンポーネント
 * @param {BudgetPieChartProps} props - コンポーネントのプロパティ
 * @param {Array<{ name: string; value: number; color: string }>} props.data - グラフに表示するデータ
 * @returns {JSX.Element} 円グラフを表示するコンポーネント
 */
function BudgetPieChart({ data }: BudgetPieChartProps): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 338, height: 338 });

  const sumValue = data.reduce((prev, current) => prev + current.value, 0);
  const hasData = data.length > 0 && sumValue > 0;

  const displayData = hasData
    ? data
    : [{ name: 'No Data', value: 1, color: '#ccc' }];

  useEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width } = entry.contentRect;
        const size = Math.min(width, 450); // 最大サイズ制限
        setDimensions({ width: size, height: size });
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  const outerRadius = Math.floor(dimensions.width / 2.2);

  return (
    <div
      ref={containerRef}
      className="relative size-fit mx-auto w-[clamp(10vh,45vw,25.33vh)] sm:w-[clamp(35vh,20.83vw,37.03vh)]"
    >
      <div>
        <PieChart width={dimensions.width} height={dimensions.height}>
          <Pie
            data={displayData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={outerRadius}
            labelLine={false}
            label={false}
            startAngle={90}
            endAngle={-270}
          >
            {displayData.map((entry, index) => (
              <Cell key={index} fill={entry.color || '#ccc'} />
            ))}
          </Pie>
        </PieChart>
      </div>
      {data.length <= 0 && (
        <div className="absolute flex items-center justify-center inset-0 text-gray-500 text-[clamp(10px,1.86vw,14px)] sm:text-[clamp(10px,0.93vw,18px)] pointer-events-none">
          表示するデータがありません
        </div>
      )}
    </div>
  );
}

export default BudgetPieChart;
