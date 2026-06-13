import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "gold" | "ghost";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  external?: boolean;
}

interface ButtonAsButton extends BaseProps {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

type PixelButtonProps = ButtonAsLink | ButtonAsButton;

const variantClasses: Record<Variant, string> = {
  primary: "bg-accent text-foreground hover:brightness-110",
  gold: "bg-accent-gold text-background-deep hover:brightness-110",
  ghost: "bg-panel-light text-foreground hover:bg-line",
};

export default function PixelButton(props: PixelButtonProps) {
  const { children, variant = "primary", className } = props;
  const classes = cn(
    "font-pixel text-[10px] sm:text-xs px-3 py-2 pixel-corners-sm transition-all",
    "inline-flex items-center justify-center gap-2 cursor-pointer",
    "active:translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed",
    variantClasses[variant],
    className
  );

  if ("href" in props && props.href) {
    return (
      <a
        href={props.href}
        target={props.external ? "_blank" : undefined}
        rel={props.external ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      type={buttonProps.type ?? "button"}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
      className={classes}
    >
      {children}
    </button>
  );
}
