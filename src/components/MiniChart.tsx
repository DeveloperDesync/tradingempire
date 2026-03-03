import { Line, LineChart, ResponsiveContainer } from "recharts";

interface MiniChartProps {
  color: string;
  width: number;
  height: number;
  trending: "up" | "down";
}

const MiniChart = ({ color, width, height, trending }: MiniChartProps) => {
  const data = Array.from({ length: 10 }, (_, i) => ({
    value: trending === "up" 
      ? 10 + i * 5 + Math.random() * 10 
      : 50 - i * 5 + Math.random() * 10,
  }));

  return (
    <div style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MiniChart;
