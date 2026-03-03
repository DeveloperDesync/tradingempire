import { TrendingUp, Github, Twitter, MessageSquare } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-muted/30 py-12 md:py-20">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-2">
          <a href="#" className="flex items-center gap-2 mb-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
              <TrendingUp className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Trading<span className="text-primary">Empire</span>
            </span>
          </a>
          <p className="text-muted-foreground max-w-sm leading-relaxed">
            The most advanced finance simulator on Roblox. Learn real-world trading, investing, and business skills in a fun, competitive environment.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4">Game</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="https://www.roblox.com/games/87642092792084/Trading-Empire" className="hover:text-primary transition-colors">Play on Roblox</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Update Log</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Leaderboards</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Wiki</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4">Community</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="https://discord.gg/DqXYhAygRH" className="hover:text-primary transition-colors">Discord</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Twitter / X</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Roblox Group</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
        <div className="flex flex-col gap-1 items-center md:items-start">
          <p>© 2026 Trading Empire. Made by <span className="text-foreground font-medium">Donutgood</span></p>
          <p>Website designed & developed by <span className="text-primary font-mono">Desync.lua</span></p>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
