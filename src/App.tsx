import { About } from "@/components/About";
import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Formation } from "@/components/Formation";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Analytics } from "@vercel/analytics/react";

export function App() {
  return (
    // Landmarks: <header> (Navbar), <main> só com o conteúdo, <footer> fora do <main>.
    // As classes de layout ficam no invólucro, como antes ficavam no <main>.
    <div className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Formation />
        <Approach />
        <Services />
        <Testimonials />
        <Manifesto />
        {/* Feed do Instagram desativado por enquanto — para reativar, reimportar
            InstagramFeed, recolocar aqui, voltar o link no Navbar e o Contato para "08". */}
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Analytics />
    </div>
  );
}
