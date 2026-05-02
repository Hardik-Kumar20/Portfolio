import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Github from "./sections/Github";
import Navbar from "./components/Navbar";


function App() {
  return (
    <div className="bg-black text-white animate-fadeIn">
      <Navbar />
      <Hero />
      <Projects />
      <Github />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;