import { MotionConfig } from "framer-motion";
import Seo from "@components/Seo";
import { Header } from "@components/Header";
import { Footer } from "@components/Footer";
import Hero from "@pages/Sections/Hero";
import Work from "@pages/Sections/Work";
import Experience from "@pages/Sections/Experience";
import About from "@pages/Sections/About";
import Contact from "@pages/Sections/Contact";

const Home = () => (
  <MotionConfig reducedMotion="user">
    <Seo />
    <a
      href="#work"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>
    <Header />
    <main>
      <Hero />
      <Work />
      <Experience />
      <About />
      <Contact />
    </main>
    <Footer />
  </MotionConfig>
);

export default Home;
