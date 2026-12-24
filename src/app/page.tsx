import { getPortfolioContent } from "@/lib/content";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { MenuRail } from "@/components/layout/MenuRail";
import { Footer } from "@/components/layout/Footer";
import { HeroWipe } from "@/components/sections/HeroWipe";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  const {
    profile,
    hero,
    callouts,
    skills,
    featuredShots,
    otherProjects,
    certificates,
    navigation,
    collageImages,
  } = getPortfolioContent();

  return (
    <LenisProvider>
      <div className="relative min-h-dvh w-full bg-ink text-paper">
        <MenuRail items={navigation} />

        <main className="w-full bg-paper md:pr-[10%]">
          <HeroWipe>
            <HeroSection
              displayName={hero.displayName}
              role={profile.role}
              location={profile.location}
              lockedLabel={hero.lockedLabel}
              decodingLabel={hero.decodingLabel}
              scrollCue={hero.scrollCue}
            />
          </HeroWipe>

          <AboutSection
            name={profile.name}
            about={profile.about}
            location={profile.location}
            callouts={callouts}
          />

          <SkillsSection groups={skills} />

          <ProjectsSection
            featuredShots={featuredShots}
            otherProjects={otherProjects}
          />

          <CertificationsSection certificates={certificates} />

          <ContactSection profile={profile} collageImages={collageImages} />
        </main>

        <Footer profile={profile} />
      </div>
    </LenisProvider>
  );
}
