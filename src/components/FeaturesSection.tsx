import { motion } from "motion/react";
import { TrendingUp, Building2, Package, Landmark, Zap, ShieldCheck } from "lucide-react";
import MiniChart from "./MiniChart";

const features = [
  {
    icon: <TrendingUp className="h-6 w-6" />,
    title: "Stock & Crypto Trading",
    desc: "Trade 10 stocks and 10 cryptos with dynamic price charts. Buy the dip or get wiped out. Fictional markets, real strategies.",
    color: "text-primary",
    chartColor: "#22c55e",
    trending: "up" as const,
  },
  {
    icon: <Building2 className="h-6 w-6" />,
    title: "Property Empire",
    desc: "Buy houses, hotels, and skyscrapers. Collect rent, enchant properties, handle maintenance. Passive income machine.",
    color: "text-accent",
    chartColor: "#e8a308",
    trending: "up" as const,
  },
  {
    icon: <Package className="h-6 w-6" />,
    title: "Dropshipping",
    desc: "Run a dropshipping store where trends change fast. Adapt to the market or go broke. Source, price, profit.",
    color: "text-primary",
    chartColor: "#22c55e",
    trending: "down" as const,
  },
  {
    icon: <Landmark className="h-6 w-6" />,
    title: "Bank Loans & Credit",
    desc: "Take bank loans to grow faster. Build your credit score or destroy it trying. Risk vs. reward at its finest.",
    color: "text-accent",
    chartColor: "#e8a308",
    trending: "up" as const,
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "100x Leverage",
    desc: "Feeling brave? Use up to 100x leverage. One good trade makes you rich. One bad trade... 💀",
    color: "text-destructive",
    chartColor: "#ef4444",
    trending: "down" as const,
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Learn Real Skills",
    desc: "Everything mirrors real-world finance. Learn trading, investing, and business — while having fun in Roblox.",
    color: "text-primary",
    chartColor: "#22c55e",
    trending: "up" as const,
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeaturesSection = () => (
  <section id="features" className="relative py-24 md:py-32">
    <div className="absolute inset-0 grid-bg opacity-20" />
    <div className="container relative z-10 mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">Features</p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Everything You Need to{" "}
          <span className="gradient-text">Dominate</span>
        </h2>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={item}
            className="group rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 hover:border-primary/30 hover:box-glow transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`flex h-11 w-11 items-center justify-center rounded-lg bg-muted ${f.color}`}>
                {f.icon}
              </div>
              <MiniChart color={f.chartColor} width={80} height={32} trending={f.trending} />
            </div>
            <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default FeaturesSection;
