
import Navbar from "./components/Navbar";
import About from "./sections/About";
import CompetitiveProgramming from "./sections/CompetitiveProgramming";
import Certifications from "./sections/Certifications";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <CompetitiveProgramming />
        <Certifications />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
