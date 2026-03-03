import { motion } from "motion/react";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useMemo } from "react";

const generateData = () => {
  const data = [];
  let price = 100;
  for (let i = 0; i < 60; i++) {
    price += (Math.random() - 0.45) * 6;
    price = Math.max(40, price);
    data.push({
      time: `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`,
      price: Math.round(price * 100) / 100,
    });
  }
  return data;
};

const LiveChartSection = () => {
  const data = useMemo(generateData, []);
  const isUp = data[data.length - 1].price > data[0].price;
  const change = ((data[data.length - 1].price - data[0].price) / data[0].price * 100).toFixed(2);

  return (
    <section id="gameplay" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">In-Game Markets</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Charts That{" "}
              <span className="gradient-text">Actually Move</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Our in-game stock & crypto market uses dynamic price algorithms with fictional assets.
              Watch the charts, spot patterns, and time your entries like a pro trader — all within Roblox.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-2xl font-bold font-mono text-primary">20</p>
                <p className="text-xs text-muted-foreground">Tradeable Assets</p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-2xl font-bold font-mono text-accent">100x</p>
                <p className="text-xs text-muted-foreground">Max Leverage</p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-2xl font-bold font-mono text-chart-up">Real-Time</p>
                <p className="text-xs text-muted-foreground">Price Updates</p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-2xl font-bold font-mono text-destructive">💀</p>
                <p className="text-xs text-muted-foreground">Liquidation Risk</p>
              </div>
            </div>
          </motion.div>

          {/* Chart */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl border border-border bg-card p-6 box-glow"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">DGC / USD</p>
                <p className="text-3xl font-bold font-mono">${data[data.length - 1].price}</p>
              </div>
              <span className={`font-mono text-sm font-semibold px-3 py-1 rounded-full ${isUp ? "bg-chart-up/10 text-chart-up" : "bg-chart-down/10 text-chart-down"}`}>
                {isUp ? "+" : ""}{change}%
              </span>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={isUp ? "#22c55e" : "#ef4444"} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={isUp ? "#22c55e" : "#ef4444"} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 14% 14%)" />
                <XAxis dataKey="time" tick={{ fill: "hsl(220 10% 50%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "hsl(220 10% 50%)", fontSize: 11 }} axisLine={false} tickLine={false} domain={["auto", "auto"]} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(220 18% 7%)",
                    border: "1px solid hsl(220 14% 14%)",
                    borderRadius: "8px",
                    fontSize: 13,
                  }}
                  labelStyle={{ color: "hsl(220 10% 50%)" }}
                />
                <Area type="monotone" dataKey="price" stroke={isUp ? "#22c55e" : "#ef4444"} fill="url(#chartGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiveChartSection;
