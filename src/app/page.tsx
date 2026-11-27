import Hero from "@/components/homepage/Hero";
import AboutMe from "@/components/homepage/AboutMe";
import Skills from "@/components/homepage/Skills";
import Projects from "@/components/homepage/Projects";
import HowIWork from "@/components/homepage/HowIWork";
import Testimonials from "@/components/homepage/Testimonials";
import Blog from "@/components/homepage/Blog";
import Contact from "@/components/homepage/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutMe />
      <Skills />
      <Projects />
      <HowIWork />
      <Testimonials />
      <Blog />
      <Contact />
    </>
  );
}
