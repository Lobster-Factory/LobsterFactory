import { AnnouncementBar } from "@/components/announcement-bar";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { MenuSection } from "@/components/menu/menu-section";
import { Gallery } from "@/components/gallery";
import { Visit } from "@/components/visit";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <MenuSection />
        <Gallery />
        <Visit />
      </main>
      <Footer />
    </>
  );
}

