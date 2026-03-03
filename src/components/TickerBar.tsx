import { motion } from "motion/react";

const tickers = [
  { symbol: "DGC", price: "$4,821", change: "+5.12%", up: true },
  { symbol: "NXT", price: "$1,247", change: "+3.89%", up: true },
  { symbol: "LNC", price: "$892", change: "-1.87%", up: false },
  { symbol: "VLP", price: "$2,156", change: "+2.34%", up: true },
  { symbol: "QTC", price: "$6,403", change: "+4.21%", up: true },
  { symbol: "STC", price: "$341", change: "-0.43%", up: false },
  { symbol: "HPN", price: "$1,089", change: "+1.56%", up: true },
  { symbol: "BLV", price: "$3,712", change: "-2.11%", up: false },
  { symbol: "PRM", price: "$567", change: "+0.91%", up: true },
  { symbol: "ZNC", price: "$2,890", change: "+7.83%", up: true },
  { symbol: "TECH", price: "$482.52", change: "+2.34%", up: true },
  { symbol: "GLBE", price: "$178.25", change: "-1.23%", up: false },
  { symbol: "MDPH", price: "$321.14", change: "+1.67%", up: true },
  { symbol: "STLM", price: "$248.91", change: "+3.42%", up: true },
  { symbol: "NOVA", price: "$156.78", change: "-0.89%", up: false },
  { symbol: "HZFG", price: "$89.33", change: "+2.15%", up: true },
  { symbol: "QCMP", price: "$721.33", change: "+4.56%", up: true },
  { symbol: "ECGN", price: "$62.41", change: "+0.78%", up: true },
  { symbol: "TITAN", price: "$502.14", change: "+1.92%", up: true },
  { symbol: "PCRC", price: "$43.67", change: "-1.45%", up: false },
];

const TickerBar = () => (
  <div className="w-full overflow-hidden border-b border-border bg-muted/50 py-2">
    <div className="animate-ticker-scroll flex w-max gap-8">
      {[...tickers, ...tickers].map((t, i) => (
        <span key={i} className="flex items-center gap-2 font-mono text-sm whitespace-nowrap">
          <span className="font-semibold text-foreground">{t.symbol}</span>
          <span className="text-muted-foreground">{t.price}</span>
          <span className={t.up ? "text-chart-up" : "text-chart-down"}>
            {t.change}
          </span>
        </span>
      ))}
    </div>
  </div>
);

export default TickerBar;
