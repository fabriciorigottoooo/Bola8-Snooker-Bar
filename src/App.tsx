import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Gallery from "./components/Gallery";
import Sinuca from "./components/Sinuca";
import Menu from "./components/Menu";
import MusicTV from "./components/MusicTV";
import CTAWhatsApp from "./components/CTAWhatsApp";
import Location from "./components/Location";
import Schedule from "./components/Schedule";
import Instagram from "./components/Instagram";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Gallery />
        <Sinuca />
        <Menu />
        <MusicTV />
        <CTAWhatsApp />
        <Location />
        <Schedule />
        <Instagram />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
