import { MotionConfig } from "framer-motion";
import ContactForm from "@pages/Form/ContactForm";
import Experience from "@pages/Experience/Experience";
import Hero from "@pages/Hero/Hero";
import About from "@pages/About/About";
import Projects from "@pages/Projects/Projects";
import Skills from "@pages/Skills/Skills";
import { Navbar } from "@components/Navbar";
import { Footer } from "@components/Footer";
import { CommandPalette } from "@components/CommandPalette";
import { CursorGlow, ScrollProgress } from "@components/Effects";
import Seo from "@components/Seo";

const Home = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Seo />
      <ScrollProgress />
      <CursorGlow />
      <div aria-hidden className="bg-noise pointer-events-none fixed inset-0 z-[70] opacity-[0.035] mix-blend-overlay" />
      <Navbar />
      <CommandPalette />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <ContactForm />
      </main>
      <Footer />
    </MotionConfig>
  );
};

export default Home;
