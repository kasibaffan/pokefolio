import { bagItems } from "@/data/bagItems";
import type { BagItemData } from "@/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import BagItem from "./BagItem";

const POCKET_LABELS: Record<BagItemData["category"], string> = {
  language: "Languages Pocket",
  ml: "ML & Modeling Pocket",
  data: "Data Pocket",
  cloud: "Cloud & DevOps Pocket",
  tooling: "Tools Pocket",
};

const POCKET_ORDER: BagItemData["category"][] = [
  "language",
  "ml",
  "data",
  "cloud",
  "tooling",
];

export default function BagSection() {
  return (
    <SectionWrapper
      id="bag"
      eyebrow="ITEMS"
      title="Bag"
      subtitle="The trainer's tech-stack inventory, sorted by pocket. Hover an item to read it."
    >
      <div className="space-y-10">
        {POCKET_ORDER.map((category) => {
          const items = bagItems.filter((item) => item.category === category);
          if (items.length === 0) return null;

          return (
            <div key={category}>
              <p className="font-pixel text-[10px] text-accent-gold mb-4 tracking-widest">
                {POCKET_LABELS[category]}
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
                {items.map((item) => (
                  <BagItem key={item.id} item={item} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
