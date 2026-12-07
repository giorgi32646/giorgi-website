import { Seo } from "../components/Seo";
import { pageByPath } from "../../lib/seo";
import { HeroSection } from "../components/HeroSection";
import { WorkSection } from "../components/WorkSection";
import { CaseStudiesSection } from "../components/CaseStudiesSection";
import { ServicesSection } from "../components/ServicesSection";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { ApproachSection } from "../components/ApproachSection";
import { AboutSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";

export function HomePage() {
  return (
    <>
      <Seo page={pageByPath("/")!} />
      <HeroSection />
      <ServicesSection />
      <WorkSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <ApproachSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
