export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const typeColorClasses: Record<string, { bg: string; text: string }> = {
  normal: { bg: "bg-type-normal", text: "text-background-deep" },
  fire: { bg: "bg-type-fire", text: "text-background-deep" },
  water: { bg: "bg-type-water", text: "text-background-deep" },
  grass: { bg: "bg-type-grass", text: "text-background-deep" },
  electric: { bg: "bg-type-electric", text: "text-background-deep" },
  psychic: { bg: "bg-type-psychic", text: "text-background-deep" },
  fighting: { bg: "bg-type-fighting", text: "text-foreground" },
  ghost: { bg: "bg-type-ghost", text: "text-foreground" },
  steel: { bg: "bg-type-steel", text: "text-background-deep" },
};
