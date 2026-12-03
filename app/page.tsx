import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <div className="wrap">
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
