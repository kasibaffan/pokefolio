interface PokeballIconProps {
  className?: string;
  size?: number;
  style?: React.CSSProperties;
}

// Original "capture orb" glyph: two-tone sphere with a center band and button.
// Not a copy of any official sprite/logo.
export default function PokeballIcon({ className, size = 48, style }: PokeballIconProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="44" fill="#eef0ff" stroke="#05060f" strokeWidth="5" />
      <path d="M6 50 A44 44 0 0 1 94 50 Z" fill="#ef4444" stroke="#05060f" strokeWidth="5" />
      <rect x="4" y="46" width="92" height="9" fill="#05060f" />
      <circle cx="50" cy="50" r="15" fill="#05060f" />
      <circle cx="50" cy="50" r="9" fill="#eef0ff" stroke="#05060f" strokeWidth="3" />
    </svg>
  );
}
