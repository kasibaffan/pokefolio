import { certificates } from "@/data/certificates";
import SectionWrapper from "@/components/ui/SectionWrapper";
import FloatingBackground from "@/components/effects/FloatingBackground";
import TMCard from "./TMCard";

export default function TMVaultSection() {
  return (
    <SectionWrapper
      id="tm-vault"
      eyebrow="PROFESSOR OAK'S"
      title="TM Vault"
      subtitle="Every certification, stored as a Technical Machine. Hover a TM to see it in action."
    >
      <FloatingBackground seed={3} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certificates.map((cert) => (
          <TMCard key={cert.id} cert={cert} />
        ))}
      </div>
    </SectionWrapper>
  );
}
