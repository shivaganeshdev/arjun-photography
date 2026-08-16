import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <Hero />
        <MarqueeStrip variant="light" />
        <About />
        <Portfolio />
        <Services />
        <MarqueeStrip variant="light" />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}