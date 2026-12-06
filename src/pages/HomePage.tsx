import { PageMeta } from '../components/PageMeta';
import { SectionDivider } from '../components/SectionDivider';
import { HeroSection } from '../components/home/HeroSection';
import { ManifestSection } from '../components/home/ManifestSection';
import { ProjectsRailSection } from '../components/home/ProjectsRailSection';
import { ServicesStackSection } from '../components/home/ServicesStackSection';
import { DisciplinePathsSection } from '../components/home/DisciplinePathsSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { ContactSection } from '../components/home/ContactSection';
import { siteConfig } from '../config/siteConfig';

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Mazhar Munir | Architectural Design & Construction Firm — 25 Years of Excellence"
        description={siteConfig.description}
      />

      <HeroSection />

      <ManifestSection />

      <SectionDivider label="Featured Projects" meta="5 Categories" theme="paper" />

      <ProjectsRailSection />

      <SectionDivider label="Practice & Services" meta="6 Disciplines" theme="dark" />

      <ServicesStackSection />

      <SectionDivider label="Studio Showcase" meta="Architecture & Build" theme="paper" />

      <DisciplinePathsSection />

      <SectionDivider label="Methodology" meta="5 Stages" theme="dark" />

      <ProcessSection />

      <SectionDivider label="Google Reviews" meta="4.8 / 5 Rating" theme="paper" />

      <TestimonialsSection />

      <ContactSection />
    </>
  );
}
