import { SpotifyLayout } from "@/components/SpotifyLayout";
import { HeroSection } from "@/components/HeroSection";
import { PopularTracksSection } from "@/components/PopularTracksSection";
import { AlbumsSection } from "@/components/AlbumsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { EducationSection } from "@/components/EducationSection";
import { ContactSection } from "@/components/ContactSection";

const Index = () => {
  return (
    <SpotifyLayout>
      <div className="min-h-screen">
        <HeroSection />
        <PopularTracksSection />
        <AlbumsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </div>
    </SpotifyLayout>
  );
};

export default Index;
