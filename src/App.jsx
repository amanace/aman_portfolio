import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MobileNav from "./components/MobileNav";

import Hero from "./pages/Hero";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Games from "./pages/Games";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="bg-black text-white">
      <Navbar />

      <div className="snap-container">

        <div className="snap-section">
          <Hero />
        </div>

        <div className="snap-section">
          <Skills />
        </div>

        <div className="snap-section">
          <Projects />
        </div>

        <div className="snap-section">
          <Games />
        </div>

        {/*
          Contact + Footer share ONE snap slot.
          Snap locks to the top (Contact).
          Footer sits below — scroll down freely into it,
          no bounce because they're one continuous block
          and we use proximity (not mandatory) snapping.
        */}
        <div className="snap-last">
          <Contact />
          <Footer />
        </div>

      </div>

      <MobileNav />
    </div>
  );
}