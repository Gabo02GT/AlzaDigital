import AnnouncementBar from "@/components/sections/AnnouncementBar";
import Hero from "@/components/sections/Hero";
import AboutUs from "@/components/sections/AboutUs";
import Metrics from "@/components/sections/Metrics";
import Services from "@/components/sections/Services";
import ValueProposition from "@/components/sections/ValueProposition";
import Process from "@/components/sections/Process";
import Technologies from "@/components/sections/Technologies";
import Pricing from "@/components/sections/Pricing";
import Team from "@/components/sections/Team";
import Integrations from "@/components/sections/Integrations";
import Clients from "@/components/sections/Clients";
import Testimonials from "@/components/sections/Testimonials";
import Guarantees from "@/components/sections/Guarantees";
import FAQ from "@/components/sections/FAQ";
import ContactForm from "@/components/sections/ContactForm";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Hero />
      <AboutUs />
      <Metrics />
      <Services />
      <ValueProposition />
      <Process />
      <Technologies />
      <Pricing />
      <Team />
      <Integrations />
      <Clients />
      <Testimonials />
      <Guarantees />
      <FAQ />
      <ContactForm />
      <CTA />
    </main>
  );
}
