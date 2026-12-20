import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import HowIWork from "@/components/HowIWork";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Reveal><About /></Reveal>
      <Reveal><Portfolio /></Reveal>
      <Reveal><HowIWork /></Reveal>
      <Reveal><Services /></Reveal>
      <Reveal><Contact /></Reveal>
      <Footer />
    </>
  );
}