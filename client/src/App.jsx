
import Navbar from "./components/Navbar";
import About from "./sections/About";
import CompetitiveProgramming from "./sections/CompetitiveProgramming";
import Certifications from "./sections/Certifications";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />

      <main id="main-content" tabIndex="-1">
        <Reveal><Hero /></Reveal>
        <Reveal><About /></Reveal>
        <Reveal><Skills /></Reveal>
        <Reveal><CompetitiveProgramming /></Reveal>
        <Reveal><Certifications /></Reveal>
        <Reveal><Projects /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <Footer />
    </>
  );
}

export default App;
