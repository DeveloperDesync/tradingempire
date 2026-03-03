import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";

const CTASection = () => (
  <section className="py-24 md:py-32 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />

    <div className="container relative z-10 text-center mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mx-auto max-w-2xl"
      >
        <p className="font-mono text-sm text-primary uppercase tracking-widest mb-4">Ready to Trade?</p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Start Building Your
          <br />
          <span className="gradient-text">Empire Today</span>
        </h2>
        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
          Join thousands of players learning real-world financial skills while competing to become the richest trader on Roblox.
        </p>
        <a href="https://www.roblox.com/games/87642092792084/Trading-Empire" target="_blank" rel="noopener noreferrer">
          <Button size="lg" className="gradient-primary text-primary-foreground border-0 text-lg px-10 h-14 font-semibold group">
            Play Trading Empire
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </a>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
