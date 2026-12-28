interface LogoIconProps {
  /** Tailwind sizing classes (responsive utilities work too) */
  className?: string;
  /**
   * Accessible label. Pass an empty string when the icon is decorative,
   * e.g. inside a link that already carries a text label.
   */
  title?: string;
}

/**
 * PixelMart icon-only logo.
 *
 * A custom shopping bag with a stylized letter "P" and pixel-inspired
 * details, filled with the brand purple-to-blue gradient. The gradient
 * bag + white "P" stay clearly visible on both light and dark
 * backgrounds, and the SVG scales cleanly at any size (favicon included).
 */
const LogoIcon = ({
  className = "h-8 w-8",
  title = "PixelMart logo",
}: LogoIconProps) => {
  const decorative = title === "";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? true : undefined}
    >
      <defs>
        <linearGradient
          id="pxm-bag-gradient"
          x1="10"
          y1="10"
          x2="54"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
      </defs>

      {/* Bag handle */}
      <path
        d="M22 27V24a10 10 0 0 1 20 0v3"
        stroke="url(#pxm-bag-gradient)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Bag body */}
      <path
        d="M12 24h40a4 4 0 0 1 4 4v20a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V28a4 4 0 0 1 4-4Z"
        fill="url(#pxm-bag-gradient)"
      />

      {/* Stylized letter "P" */}
      <rect x="23.5" y="30" width="6" height="20" rx="2" fill="#FFFFFF" />
      <path
        d="M26.5 33H33a4 4 0 0 1 0 8h-6.5"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Pixel details */}
      <rect x="49.5" y="13.5" width="7" height="7" rx="1.5" fill="#3B82F6" />
      <rect
        x="57.5"
        y="6.5"
        width="5"
        height="5"
        rx="1"
        fill="#60A5FA"
        opacity="0.85"
      />
      <rect x="50" y="5" width="4" height="4" rx="1" fill="#A78BFA" opacity="0.75" />
    </svg>
  );
};

export default LogoIcon;
