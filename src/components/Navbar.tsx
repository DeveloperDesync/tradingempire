import { motion } from "motion/react";
import { TrendingUp, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/src/components/ui/button";

const links = ["Features", "Gameplay", "Stats"];
const DISCORD_URL = "https://discord.gg/DqXYhAygRH";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl"
    >
      <div className="container flex h-16 items-center justify-between mx-auto px-4">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
            <TrendingUp className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Trading<span className="text-primary">Empire</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {l}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              Discord
            </Button>
          </a>
          <a href="https://www.roblox.com/games/87642092792084/Trading-Empire" target="_blank" rel="noopener noreferrer">
            <Button size="sm" className="gradient-primary font-semibold text-primary-foreground border-0">
              Play Now
            </Button>
          </a>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="md:hidden border-t border-border bg-background px-6 pb-6 pt-4 flex flex-col gap-4"
        >
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setOpen(false)}>
              {l}
            </a>
          ))}
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setOpen(false)}>Discord</a>
          <a href="https://www.roblox.com/games/87642092792084/Trading-Empire" target="_blank" rel="noopener noreferrer">
            <Button className="gradient-primary text-primary-foreground border-0 w-full mt-2">Play Now</Button>
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
