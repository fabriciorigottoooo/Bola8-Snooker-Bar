type IconName =
  | "billiard"
  | "beer"
  | "music"
  | "tv"
  | "map"
  | "camera"
  | "coin"
  | "phone"
  | "instagram";

export function BrandIcon({
  name,
  className = "",
  size = 24,
}: {
  name: IconName;
  className?: string;
  size?: number;
}) {
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "billiard":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="8.25" className="text-cream" stroke="currentColor" fill="none" />
          <circle cx="12" cy="12" r="5.25" fill="currentColor" opacity="0.08" />
          <circle cx="12" cy="12" r="2.8" fill="currentColor" />
          <path d="M12 7.4V16.6M7.4 12H16.6" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M7.5 7.5L16.5 16.5" stroke="currentColor" opacity="0.25" />
        </svg>
      );
    case "beer":
      return (
        <svg {...shared}>
          <path d="M7 7.5h8.5v7.2a4.3 4.3 0 0 1-4.3 4.3h-.9a4.3 4.3 0 0 1-4.3-4.3V7.5Z" />
          <path d="M15.5 9.5H18a2 2 0 0 1 0 4h-2.5" />
          <path d="M10 4.5v3M8.5 4.5h3" />
          <path d="M9 12.5h4" />
        </svg>
      );
    case "music":
      return (
        <svg {...shared}>
          <path d="M9 18V5l9-2v13" />
          <circle cx="7" cy="18" r="2.5" />
          <circle cx="16" cy="16" r="2.5" />
        </svg>
      );
    case "tv":
      return (
        <svg {...shared}>
          <rect x="3.5" y="5" width="17" height="12" rx="1.8" />
          <path d="M9 19h6M12 17v2" />
        </svg>
      );
    case "map":
      return (
        <svg {...shared}>
          <path d="M12 20.5s6-4.8 6-10.2A6 6 0 0 0 6 10.3c0 5.4 6 10.2 6 10.2Z" />
          <circle cx="12" cy="10.3" r="2.5" />
        </svg>
      );
    case "camera":
      return (
        <svg {...shared}>
          <path d="M4.5 8.5h3l1.3-2.2h6.4l1.3 2.2h3a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V10a1.5 1.5 0 0 1 1.5-1.5Z" />
          <circle cx="12" cy="13.5" r="3.5" />
        </svg>
      );
    case "coin":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="6.5" />
          <path d="M9.2 9.2h5.6a2.4 2.4 0 1 1 0 4.8H9.2a2.4 2.4 0 1 0 0 4.8h5.6" />
        </svg>
      );
    case "phone":
      return (
        <svg {...shared}>
          <path d="M7 4.5h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z" />
          <path d="M10 17.5h4" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...shared}>
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}
