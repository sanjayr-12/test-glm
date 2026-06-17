import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Career from "./components/Career";
import Ventures from "./components/Ventures";
import Mission from "./components/Mission";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Career />
        <Ventures />
        <Mission />
      </main>
      <Footer />
    </>
  );
}
