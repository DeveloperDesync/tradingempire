import { motion } from "motion/react";
import { ArrowRight, TrendingUp, DollarSign, Building2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";

const HeroSection = () => (
  <section className="relative overflow-hidden">
    {/* Grid background */}
    <div className="absolute inset-0 grid-bg opacity-40" />
    <div className="absolute inset-0 scanline pointer-events-none" />
    {/* Radial glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

    <div className="container relative z-10 py-24 md:py-36 lg:py-44 mx-auto px-4">
      <div className="mx-auto max-w-4xl text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-8"
        >
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          Update 1 is LIVE — New stocks & properties
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6"
        >
          Turn{" "}
          <span className="gradient-text">$0</span>
          <br />
          into{" "}
          <span className="gradient-text">$999,999,999</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed"
        >
          Trade fictional stocks & crypto with dynamic charts. Buy properties. Run a dropshipping empire.
          Take loans. Use up to <span className="text-accent font-semibold">100x leverage</span>.
          Most players go bankrupt in 10 minutes — <span className="text-foreground font-medium">can you beat the market?</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="https://www.roblox.com/games/87642092792084/Trading-Empire" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="gradient-primary text-primary-foreground border-0 text-lg px-8 h-14 font-semibold group">
              Play Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
        </motion.div>

        {/* Floating stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
        >
          <StatCard icon={<TrendingUp className="h-5 w-5 text-primary" />} label="Active Players" value="3,200+" />
          <StatCard icon={<DollarSign className="h-5 w-5 text-accent" />} label="Trades Made" value="1.2M+" />
          <StatCard icon={<Building2 className="h-5 w-5 text-primary" />} label="Properties Owned" value="450K+" />
        </motion.div>
      </div>
    </div>
  </section>
);

const StatCard = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="rounded-xl border border-border bg-card/60 backdrop-blur-sm p-5 flex items-center gap-4 box-glow">
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
      {icon}
    </div>
    <div className="text-left">
      <p className="text-2xl font-bold font-mono">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  </div>
);

export default HeroSection;
