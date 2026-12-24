import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { profile, skills } from "@/data/profile";
import { projects } from "@/data/projects";
import { certificates } from "@/data/certificates";

export interface NavItem {
  id: string;
  label: string;
  index: string;
  href: string;
}

export interface ProfileData {
  name: string;
  role: string;
  location: string;
  about: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string | null;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  images: string[];
  featured: boolean;
  repo: string;
  live: string;
}

export interface FeaturedShot {
  id: string;
  title: string;
  summary: string;
  image: string;
  shotLabel: string;
  repo: string;
  live: string;
}

export interface CertificateItem {
  id: number;
  title: string;
  image: string;
}

export interface HeroContent {
  displayName: string;
  lockedLabel: string;
  decodingLabel: string;
  scrollCue: string;
}

export interface PortfolioContent {
  profile: ProfileData;
  hero: HeroContent;
  callouts: string[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  featuredShots: FeaturedShot[];
  otherProjects: ProjectItem[];
  certificates: CertificateItem[];
  navigation: NavItem[];
  collageImages: Array<{ src: string; alt: string }>;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function resolvePublicAsset(assetPath: string): string | null {
  const trimmed = assetPath.trim();
  if (!trimmed || !trimmed.startsWith("/")) return null;
  const fullPath = path.join(process.cwd(), "public", trimmed.slice(1));
  return existsSync(fullPath) ? trimmed : null;
}

function cleanUrl(url: string | undefined): string {
  return url ? url.trim() : "";
}

export function getPortfolioContent(): PortfolioContent {
  const profileData: ProfileData = {
    name: profile.name,
    role: profile.role,
    location: profile.location,
    about: profile.about,
    email: profile.email.trim(),
    github: cleanUrl(profile.github),
    linkedin: cleanUrl(profile.linkedin),
    resumeUrl: resolvePublicAsset(profile.resume),
  };

  const skillGroups: SkillGroup[] = Object.entries(skills).map(
    ([name, items]) => ({
      name,
      items: [...items],
    })
  );

  const normalizedProjects: ProjectItem[] = projects.map((project) => ({
    id: slugify(project.title),
    title: project.title,
    summary: project.summary,
    images: project.images.filter((img) => Boolean(resolvePublicAsset(img))),
    featured: project.featured,
    repo: cleanUrl(project.repo),
    live: cleanUrl(project.live),
  }));

  const featuredShots: FeaturedShot[] = normalizedProjects
    .filter((project) => project.featured && project.images.length > 0)
    .flatMap((project) =>
      project.images.map((image, idx) => ({
        id: `${project.id}-${idx + 1}`,
        title: project.title,
        summary: project.summary,
        image,
        shotLabel:
          project.images.length > 1
            ? `${project.title} — ${idx + 1}/${project.images.length}`
            : project.title,
        repo: project.repo,
        live: project.live,
      }))
    );

  const otherProjects = normalizedProjects.filter(
    (project) => !project.featured
  );

  const certificateItems: CertificateItem[] = certificates
    .filter((cert) => Boolean(resolvePublicAsset(cert.image)))
    .map((cert) => ({
      id: cert.id,
      title: cert.title,
      image: cert.image,
    }));

  const profileImage = resolvePublicAsset("/images/profile.jpg");
  const collageImages: Array<{ src: string; alt: string }> = [
    ...(profileImage ? [{ src: profileImage, alt: `${profile.name} portrait` }] : []),
    ...featuredShots.map((shot) => ({
      src: shot.image,
      alt: `${shot.title} screenshot`,
    })),
  ];

  const navigation: NavItem[] = [
    { id: "hero", label: "Index", index: "01", href: "#hero" },
    { id: "about", label: "About", index: "02", href: "#about" },
    { id: "skills", label: "Skills", index: "03", href: "#skills" },
    { id: "projects", label: "Projects", index: "04", href: "#projects" },
    { id: "certifications", label: "Certs", index: "05", href: "#certifications" },
    { id: "contact", label: "Contact", index: "06", href: "#contact" },
  ];

  return {
    profile: profileData,
    hero: {
      displayName: profile.name.toUpperCase(),
      lockedLabel: "focus locked",
      decodingLabel: "decrypting",
      scrollCue: "Scroll",
    },
    callouts: ["Full stack", "Cybersecurity", "Team lead"],
    skills: skillGroups,
    projects: normalizedProjects,
    featuredShots,
    otherProjects,
    certificates: certificateItems,
    navigation,
    collageImages,
  };
}
