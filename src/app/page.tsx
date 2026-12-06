import { StoreProvider } from "@/context/StoreContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { HeroToDifferenceStage } from "@/components/HeroToDifferenceStage";
import { Collections } from "@/components/Collections";
import { AboutSection } from "@/components/AboutSection";
import { Showroom } from "@/components/Showroom";
import { Footer } from "@/components/Footer";
import { Drawers } from "@/components/Drawers";

export default function Home() {
  return (
    <StoreProvider>
      <SmoothScroll />
      <div className="min-h-screen flex flex-col bg-[#FAF7F4] text-[#101C32]">
        <Navbar />
        <main className="flex-1">
          <HeroToDifferenceStage />
          <Collections />
          <AboutSection />
          <Showroom />
        </main>
        <Footer />
        <Drawers />
      </div>
    </StoreProvider>
  );
}
