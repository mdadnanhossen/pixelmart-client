import LogoIcon from "@/components/brand/logo-icon";

type BrandLogoSize = "sm" | "md" | "lg";

interface BrandLogoProps {
  /** Background the logo sits on — controls wordmark contrast */
  theme?: "light" | "dark";
  size?: BrandLogoSize;
  /** Extra classes merged onto the wrapper (spacing/positioning only) */
  className?: string;
}

const sizeStyles: Record<
  BrandLogoSize,
  { icon: string; text: string; gap: string }
> = {
  sm: { icon: "h-7 w-7", text: "text-lg", gap: "gap-2" },
  md: { icon: "h-8 w-8", text: "text-2xl", gap: "gap-2.5" },
  lg: { icon: "h-10 w-10", text: "text-3xl", gap: "gap-3" },
};

// Purple-to-blue wordmark gradient, tuned for contrast per background
const wordmarkGradient: Record<"light" | "dark", string> = {
  light: "from-violet-600 via-indigo-500 to-blue-500",
  dark: "from-violet-300 via-indigo-300 to-blue-300",
};

/**
 * Full PixelMart logo: icon + bold "PixelMart." wordmark in a clean,
 * modern gradient. Wrap it in a `<Link>` at the call site when the
 * logo should navigate (keeps each page's own link behaviour).
 */
const BrandLogo = ({
  theme = "light",
  size = "md",
  className = "",
}: BrandLogoProps) => {
  const styles = sizeStyles[size];

  return (
    <span
      className={`inline-flex shrink-0 items-center ${styles.gap} ${className}`}
    >
      <LogoIcon
        className={`${styles.icon} shrink-0`}
        title=""
      />

      <span
        className={`bg-gradient-to-r ${wordmarkGradient[theme]} bg-clip-text font-bold tracking-tight text-transparent ${styles.text}`}
      >
        PixelMart.
      </span>
    </span>
  );
};

export default BrandLogo;
