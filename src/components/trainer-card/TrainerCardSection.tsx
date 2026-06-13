import SectionWrapper from "@/components/ui/SectionWrapper";
import FloatingBackground from "@/components/effects/FloatingBackground";
import TrainerCard from "./TrainerCard";

export default function TrainerCardSection() {
  return (
    <SectionWrapper
      id="trainer-card"
      eyebrow="TRAINER PROFILE"
      title="Trainer Card"
      subtitle="Every trainer starts with a card. Tap it to flip and view the full status page."
    >
      <FloatingBackground seed={1} />
      <TrainerCard />
    </SectionWrapper>
  );
}
