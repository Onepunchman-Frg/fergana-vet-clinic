import { MotionConfig } from "framer-motion";

import { About } from "./About";
import { Contact } from "./Contact";
import { Faq } from "./Faq";
import { FloatingActions } from "./FloatingActions";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { MapSection } from "./MapSection";
import { Reviews } from "./Reviews";
import { Services } from "./Services";
import { Team } from "./Team";
import { Why } from "./Why";

/** Порядок разделов страницы. Язык берётся из адреса в routes/__root.tsx. */
export function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="clinic-site min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <Hero />
          <About />
          <Services />
          <Why />
          <Team />
          <Gallery />
          <Reviews />
          <Faq />
          <Contact />
          <MapSection />
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}
