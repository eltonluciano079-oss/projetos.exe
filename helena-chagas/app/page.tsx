import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Booking from "@/components/Booking";
import MobileCta from "@/components/MobileCta";
import Motion from "@/components/Motion";
import { Contact, Experience, Faq, Footer, Studio, Testimonials } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Services />
        <Portfolio />
        <Studio />
        <Experience />
        <Booking />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
      <Motion />
    </>
  );
}
