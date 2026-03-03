import TickerBar from "@/src/components/TickerBar";
import Navbar from "@/src/components/Navbar";
import HeroSection from "@/src/components/HeroSection";
import FeaturesSection from "@/src/components/FeaturesSection";
import LiveChartSection from "@/src/components/LiveChartSection";
import StatsSection from "@/src/components/StatsSection";
import CTASection from "@/src/components/CTASection";
import Footer from "@/src/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <TickerBar />
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <LiveChartSection />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
