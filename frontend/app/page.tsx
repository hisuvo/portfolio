import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <Experience/>
      <Services/>
      <Contact/>
    </div>
  );
}

        // <About />
        // <Skills />
        // <Projects />
        // <Experience />
        // <Services />
        // <Contact />