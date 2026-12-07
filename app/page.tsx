import Features from "./components/sections/Features";
import Hero from "./components/sections/Hero";
import Introduction from "./components/sections/Introduction";
import AppShowcase from "./components/sections/AppShowcase";
import WhyCrackConnect from "./components/sections/WhyCrackConnect";
import HowItWorks from "./components/sections/HowItWorks";
import DownloadCTA from "./components/sections/DownloadCTA";
import FAQ from "./components/sections/FAQ";
export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <Features />
      <AppShowcase />
      <WhyCrackConnect />
      <HowItWorks />  
      <DownloadCTA />
      <FAQ />
    </>
  );
}