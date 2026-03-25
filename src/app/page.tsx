import HeroIntro     from "@/components/HeroIntro";
import Navigation    from "@/components/Navigation";
import About         from "@/components/About";
import MissionVision from "@/components/MissionVision";
import Industries    from "@/components/Industries";
import Contact       from "@/components/Contact";
import Footer        from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navigation />
      <HeroIntro />
      <About />
      <MissionVision />
      <Industries />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
