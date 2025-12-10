import { Layout } from "@/components/Layout";
import { HeroSection } from "@/components/HeroSection";
import { StatsSection } from "@/components/StatsSection";
import { AboutSection } from "@/components/AboutSection";
import { ValuesSection } from "@/components/ValuesSection";
import { SubsidiariesSection } from "@/components/SubsidiariesSection";
import { CTASection } from "@/components/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ValuesSection />
      <SubsidiariesSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
