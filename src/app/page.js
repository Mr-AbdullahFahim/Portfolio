import Hero from "./components/hero/Hero";
import About from "./components/sections/About";
import PortfolioPanels from "./components/sections/PortfolioPanels";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Contactus from "./components/sections/Contactus";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <PortfolioPanels />
      <Experience />
      <Education />
      <Contactus />
    </>
  );
}
