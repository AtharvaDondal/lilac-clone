import About from "./components/About";
import AboutIntro from "./components/AboutIntro";
import CallToAction from "./components/CalltoAction";
import CTABanner from "./components/CTABanner";
import FAQ from "./components/FAQ";
import Hero from "./components/Hero";
import ProfessionalBackground from "./components/ProfessionalBackground";
import SecondLastComp from "./components/SecondLastComp";
import Specialties from "./components/Specialities";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <Specialties />
      <CallToAction />
      <About />
      <FAQ />
      <ProfessionalBackground />
      <CTABanner />
      <SecondLastComp />
    </>
  );
}
