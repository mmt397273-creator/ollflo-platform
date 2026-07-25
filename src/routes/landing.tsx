import { Navbar } from "../components/landing/Navbar";
import { Hero } from "../components/landing/Hero";
import { Stats } from "../components/landing/Stats";
import { Benefits } from "../components/landing/Benefits";
import { HowItWorks } from "../components/landing/HowItWorks";
import { Features } from "../components/landing/Features";
import { DashboardShowcase } from "../components/landing/DashboardShowcase";
import { Pricing } from "../components/landing/Pricing";
import { Testimonials } from "../components/landing/Testimonials";
import { Faq } from "../components/landing/Faq";
import { FinalCta } from "../components/landing/FinalCta";
import { Footer } from "../components/landing/Footer";

export function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Benefits />
      <HowItWorks />
      <Features />
      <DashboardShowcase />
      <Pricing />
      <Testimonials />
      <Faq />
      <FinalCta />
      <Footer />
    </>
  );
}

export default LandingPage;