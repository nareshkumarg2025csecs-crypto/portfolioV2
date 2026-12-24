import Image from "next/image";
import type { ProfileData } from "@/lib/content";
import { ViewfinderFrame } from "@/components/effects/ViewfinderFrame";

interface ContactSectionProps {
  profile: ProfileData;
  collageImages: Array<{ src: string; alt: string }>;
}

function CollageTile({
  img,
  className = "",
}: {
  img: { src: string; alt: string };
  className?: string;
}) {
  const isPortrait = img.src.includes("profile");
  return (
    <div
      className={`border border-paper/25 bg-paper p-1.5 ${className}`}
    >
      <div
        className={`relative w-full overflow-hidden bg-ink ${
          isPortrait ? "aspect-[4/5]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(max-width: 1024px) 45vw, 22vw"
          className="object-contain"
          loading="lazy"
        />
      </div>
    </div>
  );
}

export function ContactSection({
  profile,
  collageImages,
}: ContactSectionProps) {
  const hasLinks =
    Boolean(profile.email) ||
    Boolean(profile.github) ||
    Boolean(profile.linkedin) ||
    Boolean(profile.resumeUrl);

  const leftImages = collageImages.filter((_, idx) => idx % 2 === 0).slice(0, 3);
  const rightImages = collageImages.filter((_, idx) => idx % 2 === 1).slice(0, 3);

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="relative flex min-h-[100svh] w-full items-center justify-center bg-ink px-4 py-20 text-paper outline-none sm:px-8 lg:px-10 lg:py-24"
    >
      {/* Full-color photos arranged AROUND the Contact card, never behind it */}
      <div className="grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_minmax(380px,520px)_1fr] lg:gap-10">
        {/* Left flanking photos (desktop) */}
        <div className="hidden flex-col gap-6 lg:flex">
          {leftImages.map((img, idx) => (
            <CollageTile
              key={img.src}
              img={img}
              className={
                idx === 0
                  ? "w-[82%] -rotate-2 self-start"
                  : idx === 1
                    ? "w-[92%] rotate-1 self-end"
                    : "w-[78%] -rotate-1 self-start"
              }
            />
          ))}
        </div>

        {/* Center Contact card — clean, unobstructed, high contrast */}
        <div className="relative z-10 mx-auto w-full max-w-xl">
          <ViewfinderFrame active tone="dark" className="bg-ink p-7 sm:p-11">
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-0.5 w-6 bg-signal" aria-hidden="true" />
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-paper/75">
                    06 — Get in touch
                  </span>
                </div>

                <h2
                  id="contact-heading"
                  className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-paper"
                >
                  Contact
                </h2>

                <p className="text-base text-paper/80 sm:text-lg">
                  {profile.name} · {profile.location}
                </p>
              </div>

              {hasLinks && (
                <div className="space-y-4 border-t border-paper/20 pt-6">
                  {profile.email && (
                    <div>
                      <span className="mb-1 block text-xs uppercase tracking-[0.14em] text-paper/70">
                        Email
                      </span>
                      <a
                        href={`mailto:${profile.email}`}
                        className="break-all font-mono text-sm text-paper underline decoration-paper/40 underline-offset-4 transition-colors hover:text-signal hover:decoration-signal sm:text-base"
                      >
                        {profile.email}
                      </a>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 pt-2">
                    {profile.github && (
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-paper/35 bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:border-signal hover:bg-signal hover:text-paper"
                      >
                        GitHub ↗
                      </a>
                    )}

                    {profile.linkedin && (
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-paper/35 bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:border-signal hover:bg-signal hover:text-paper"
                      >
                        LinkedIn ↗
                      </a>
                    )}

                    {profile.resumeUrl && (
                      <a
                        href={profile.resumeUrl}
                        download
                        className="border border-paper bg-paper px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-signal hover:bg-signal hover:text-paper"
                      >
                        Resume ↓
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </ViewfinderFrame>
        </div>

        {/* Right flanking photos (desktop) */}
        <div className="hidden flex-col gap-6 lg:flex">
          {rightImages.map((img, idx) => (
            <CollageTile
              key={img.src}
              img={img}
              className={
                idx === 0
                  ? "w-[90%] rotate-2 self-end"
                  : idx === 1
                    ? "w-[80%] -rotate-1 self-start"
                    : "w-[88%] rotate-1 self-end"
              }
            />
          ))}
        </div>

        {/* Mobile / tablet photo grid neatly below the Contact card */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
          {collageImages.slice(0, 6).map((img) => (
            <CollageTile key={img.src} img={img} className="w-full" />
          ))}
        </div>
      </div>
    </section>
  );
}
