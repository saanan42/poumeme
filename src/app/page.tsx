import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import HowToBuy from "@/components/HowToBuy";
import Tokenomics from "@/components/Tokenomics";
import Memes from "@/components/Memes";
import TikToks from "@/components/TikToks";
import JoinMovement from "@/components/JoinMovement";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Marquee />
      <About />
      <HowToBuy />
      <Tokenomics />
      <Memes />
      <TikToks />
      <JoinMovement />
      <Footer />
    </main>
  );
}
