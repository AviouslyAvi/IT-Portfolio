import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Identity } from "@/components/Identity";
import { Work } from "@/components/Work";
import { Stack } from "@/components/Stack";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Identity />
      <Work />
      <Stack />
      <Contact />
      <Footer />
    </main>
  );
}
