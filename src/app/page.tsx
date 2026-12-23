import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { NewLocation } from "@/components/new-location";
import { SpecialOffer } from "@/components/special-offer";
import { WhyUs } from "@/components/why-us";
import { MenuSection } from "@/components/menu/menu-section";
import { SocialProof } from "@/components/social-proof";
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
        <SpecialOffer />
        <WhyUs />
        <MenuSection />
        <SocialProof />
        <Story />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
