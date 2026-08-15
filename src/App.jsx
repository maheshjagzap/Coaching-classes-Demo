import "./styles/global.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Courses from "./components/Courses";
import Features from "./components/Features";
import WhyUs from "./components/WhyUs";
import Process from "./components/Process";
import Placement from "./components/Placement";
import Testimonials from "./components/Testimonials";
import Trainers from "./components/Trainers";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWA from "./components/FloatingWA";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Courses />
        <Features />
        <WhyUs />
        <Process />
        <Placement />
        <Testimonials />
        <Trainers />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}
