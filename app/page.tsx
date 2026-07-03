import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import GlassShowcase from "@/components/sections/GlassShowcase";
import CompanySection from "@/components/sections/CompanySection";
import ProductsPreview from "@/components/sections/ProductsPreview";
import ProjectsPreview from "@/components/sections/ProjectsPreview";
import Manufacturing from "@/components/sections/Manufacturing";
import WhyChoose from "@/components/sections/WhyChoose";
import CertificatesPreview from "@/components/sections/CertificatesPreview";
import ContactPreview from "@/components/sections/ContactPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <GlassShowcase />
      <CompanySection />
      <ProductsPreview />
      <ProjectsPreview />
      <Manufacturing />
      <WhyChoose />
      <CertificatesPreview />
      <ContactPreview />
    </>
  );
}
