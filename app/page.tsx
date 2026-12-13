import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InfoSections } from "@/components/InfoSections";
import { Navbar } from "@/components/Navbar";
import { Summarizer } from "@/components/Summarizer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Summarizer />
        <InfoSections />
      </main>
      <Footer />
    </div>
  );
}
