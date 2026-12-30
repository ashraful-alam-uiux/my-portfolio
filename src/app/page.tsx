import {
  About,
  Contact,
  Experience,
  Footer,
  Hero,
  Marquee,
  Nav,
  Services,
  Work,
} from "@/components/sections";
import { MotionProvider } from "@/components/ui";

export default function Home() {
  return (
    <MotionProvider>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-black"
      >
        Skip to selected work
      </a>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
