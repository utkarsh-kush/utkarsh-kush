import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center bg-background">
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Contact />
    </main>
  );
}
