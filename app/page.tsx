import About from "./[components]/About";
import Contact from "./[components]/Contact";
import Footer from "./[components]/Footer";
import Hero from "./[components]/Hero";
import Navbar from "./[components]/Navbar";
import Skills from "./[components]/Skills";
import Work from "./[components]/Work";

export default function Home() {
  return (
    <main className="bg-[#FAF7F2] min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
