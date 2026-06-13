import type { IconType } from "react-icons";
import { SiGmail, SiGithub } from "react-icons/si";
import { FaLinkedin, FaPhone } from "react-icons/fa6";
import { contact } from "@/data/contact";
import SectionWrapper from "@/components/ui/SectionWrapper";
import PixelPanel from "@/components/ui/PixelPanel";
import { cn } from "@/lib/utils";

interface GearApp {
  id: string;
  label: string;
  icon: IconType;
  href: string | null;
  hint: string;
}

const apps: GearApp[] = [
  {
    id: "gmail",
    label: "Mail",
    icon: SiGmail,
    href: `mailto:${contact.gmail}`,
    hint: contact.gmail,
  },
  {
    id: "github",
    label: "GitHub",
    icon: SiGithub,
    href: contact.github,
    hint: "View source code",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: FaLinkedin,
    href: contact.linkedin,
    hint: contact.linkedin ?? "Not linked yet",
  },
  {
    id: "phone",
    label: "Call",
    icon: FaPhone,
    href: contact.phone ? `tel:${contact.phone}` : null,
    hint: contact.phone ?? "Not linked yet",
  },
];

export default function PokeGearSection() {
  return (
    <SectionWrapper
      id="pokegear"
      eyebrow="COMMUNICATIONS"
      title="PokeGear"
      subtitle="Reach out through any of these signals. Greyed-out apps haven't been linked yet."
    >
      <PixelPanel accent className="max-w-sm mx-auto p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4 px-1">
          <span className="font-pixel text-[10px] text-accent-gold">POKeGEAR 3.0</span>
          <span className="w-2 h-2 rounded-full bg-type-grass animate-pulse" />
        </div>

        <div className="bg-background-deep pixel-corners-sm p-4 grid grid-cols-2 gap-3">
          {apps.map((app) => {
            const Icon = app.icon;
            const enabled = Boolean(app.href);

            const content = (
              <>
                <Icon size={26} className={enabled ? "text-foreground" : "text-muted"} />
                <p className="font-pixel text-[9px] text-foreground">{app.label}</p>
                <p className="font-retro text-sm text-muted truncate w-full text-center">
                  {enabled ? app.hint : "Not configured"}
                </p>
              </>
            );

            if (enabled) {
              return (
                <a
                  key={app.id}
                  href={app.href!}
                  target={app.id === "gmail" || app.id === "phone" ? undefined : "_blank"}
                  rel={app.id === "gmail" || app.id === "phone" ? undefined : "noopener noreferrer"}
                  className="pixel-corners-sm bg-panel pixel-border flex flex-col items-center justify-center gap-2 p-4 transition-transform hover:-translate-y-1 hover:pixel-border-accent"
                >
                  {content}
                </a>
              );
            }

            return (
              <div
                key={app.id}
                className={cn(
                  "pixel-corners-sm bg-panel pixel-border flex flex-col items-center justify-center gap-2 p-4",
                  "opacity-40 cursor-not-allowed"
                )}
              >
                {content}
              </div>
            );
          })}
        </div>
      </PixelPanel>
    </SectionWrapper>
  );
}
