import { About } from "@/components/sections/About";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { CTABanner } from "@/components/sections/CTABanner";
import { GeoPresence } from "@/components/sections/GeoPresence";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { Values } from "@/components/sections/Values";
import { WhyChoose } from "@/components/sections/WhyChoose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Values />
      <Services />
      <WhyChoose />
      <About />
      <Testimonials />
      <GeoPresence />
      <CTABanner />
      <Blog />
      <Contact />
    </>
  );
}
