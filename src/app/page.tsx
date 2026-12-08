import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { NewLocation } from "@/components/new-location";
import { MenuSection } from "@/components/menu/menu-section";
import { Gallery } from "@/components/gallery";
import { Story } from "@/components/story";
import { Visit } from "@/components/visit";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <NewLocation />
        <HowItWorks />
        <MenuSection />
        <Gallery />
        <Story />
        <Visit />
      </main>
      <Footer />
    </>
  );
}

