import { Home } from "@/components/sections/home";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Collections } from "@/components/sections/collections";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { Partners } from "@/components/sections/partners";
import { Events } from "@/components/sections/events";
import { Faq } from "@/components/sections/faq";
import { Careers } from "@/components/sections/careers";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Home />
      <About />
      <Services />
      <Collections />
      <Pricing />
      <Testimonials />
      <Partners />
      <Events />
      <Faq />
      <Careers />
      <Contact />
    </>
  );
}
