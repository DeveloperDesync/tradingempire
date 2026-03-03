import { motion } from "motion/react";
import { BarChart, Bar, ResponsiveContainer, Cell } from "recharts";

const barData = [
  { v: 40 }, { v: 65 }, { v: 50 }, { v: 80 }, { v: 55 }, { v: 90 }, { v: 70 }, { v: 95 }, { v: 60 }, { v: 85 },
  { v: 72 }, { v: 88 },
];

const stats = [
  { label: "Active Players Right Now", value: "3,217", suffix: "" },
  { label: "Total Favorites", value: "6,994", suffix: "+" },
  { label: "Stocks & Crypto", value: "20", suffix: "+" },
  { label: "Max Leverage", value: "100", suffix: "x" },
];

const StatsSection = () => (
  <section id="stats" className="py-24 md:py-32 relative">
    <div className="absolute inset-0 grid-bg opacity-20" />
    <div className="container relative z-10 mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">Stats</p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          The Numbers Don't{" "}
          <span className="gradient-text">Lie</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 text-center hover:box-glow transition-all"
          >
            <p className="text-4xl md:text-5xl font-bold font-mono gradient-text mb-2">
              {s.value}{s.suffix}
            </p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Mini bar chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-xl border border-border bg-card/50 p-6 max-w-2xl mx-auto"
      >
        <p className="text-sm text-muted-foreground mb-4 font-mono">Player Growth (Last 12 Months)</p>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={barData}>
            <Bar dataKey="v" radius={[4, 4, 0, 0]}>
              {barData.map((_, i) => (
                <Cell 
                  key={i} 
                  fill={i === barData.length - 1 
                    ? "var(--color-primary)" 
                    : "color-mix(in srgb, var(--color-muted-foreground), transparent 80%)"
                  } 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  </section>
);

export default StatsSection;
