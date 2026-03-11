import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyTangerine from "./components/WhyTangerine";
import InsuranceSolutions from "./components/InsuranceSolutions";
import CoveragePlans from "./components/CoveragePlans";
import WhoBenefits from "./components/WhoBenefits";
import Testimonials from "./components/Testimonials";
import StayCovered from "./components/StayCovered";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="w-full flex flex-col overflow-x-clip" style={{ gap: "clamp(12px, 1.389vw, 28px)" }}>
      <Navbar />
      <Hero />
      <WhyTangerine />
      <InsuranceSolutions />
      <CoveragePlans />
      <WhoBenefits />
      <Testimonials />
      <StayCovered />
      <Footer />
    </main>
  );
}
