import { useId } from "react";
import { cn } from "@/lib/utils";

type ProductLogoProps = {
  productId: string;
  size?: number;
  className?: string;
};

/**
 * Custom geometric brand marks for each Swiftly PH product.
 * Each product gets its own distinct identity while staying crisp on white cards.
 */
export function ProductLogo({
  productId,
  size = 48,
  className,
}: ProductLogoProps) {
  const uid = useId().replace(/:/g, "");

  switch (productId) {
    /* 1. RentalOS: kinetic highway loop + key/wheel mark */
    case "rentalos":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={cn("shrink-0", className)}
        >
          <defs>
            <linearGradient
              id={`rentalos-${uid}`}
              x1="4"
              y1="4"
              x2="44"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#006241" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill={`url(#rentalos-${uid})`} />
          {/* Stylized R-road ribbon + wheel hub */}
          <path
            d="M14 34V16C14 14.3431 15.3431 13 17 13H25.5C29.6421 13 33 16.3579 33 20.5C33 24.088 30.481 27.087 27.11 27.826L33.5 34"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 27H25"
            stroke="#A7F3D0"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="25.5" cy="20.2" r="2.6" fill="#F4E8BC" />
        </svg>
      );

    /* 2. AutoOps: sleek automotive speed-diamond & ops chevron */
    case "autoops":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={cn("shrink-0", className)}
        >
          <defs>
            <linearGradient
              id={`autoops-${uid}`}
              x1="4"
              y1="4"
              x2="44"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#0F1F1A" />
              <stop offset="100%" stopColor="#1E3A32" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill={`url(#autoops-${uid})`} />
          {/* Precision A-frame chassis + horizon line */}
          <path
            d="M12.5 33L22.3 14.2C23.02 12.82 24.98 12.82 25.7 14.2L35.5 33"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 27.5H30.5"
            stroke="#10B981"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M21 33L24 27.5L27 33"
            fill="#C9A227"
          />
        </svg>
      );

    /* 3. RetailCore: multi-branch connected hub / isometric core */
    case "retailcore":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={cn("shrink-0", className)}
        >
          <defs>
            <linearGradient
              id={`retailcore-${uid}`}
              x1="6"
              y1="4"
              x2="42"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#047857" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill={`url(#retailcore-${uid})`} />
          {/* Multi-branch connected nodes around central core */}
          <path
            d="M24 13L33.5 18.5V29.5L24 35L14.5 29.5V18.5L24 13Z"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M24 13V24M24 24L33.5 18.5M24 24L14.5 18.5M24 24V35"
            stroke="#A7F3D0"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="3.4" fill="#F4E8BC" />
        </svg>
      );

    /* 4. FlexPOS: modular flexible bento tiles */
    case "flexpos":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={cn("shrink-0", className)}
        >
          <defs>
            <linearGradient
              id={`flexpos-${uid}`}
              x1="4"
              y1="6"
              x2="44"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#0F766E" />
              <stop offset="100%" stopColor="#14B8A6" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill={`url(#flexpos-${uid})`} />
          {/* Modular adaptable blocks forming an abstract F */}
          <rect x="13" y="13" width="22" height="7" rx="3.5" fill="#FFFFFF" />
          <rect x="13" y="23" width="14" height="6.5" rx="3.25" fill="#CCFBF1" />
          <rect x="13" y="32" width="7.5" height="6.5" rx="3.25" fill="#FFFFFF" />
          <circle cx="31.5" cy="31.5" r="4.5" fill="#F4E8BC" />
        </svg>
      );

    /* 5. Planora: AI-first smart board + orbital spark */
    case "planora":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={cn("shrink-0", className)}
        >
          <defs>
            <linearGradient
              id={`planora-${uid}`}
              x1="4"
              y1="4"
              x2="44"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#065F46" />
              <stop offset="55%" stopColor="#059669" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill={`url(#planora-${uid})`} />
          {/* Board columns + AI spark star */}
          <rect x="12" y="14" width="6.5" height="20" rx="3.25" fill="#FFFFFF" />
          <rect
            x="21"
            y="14"
            width="6.5"
            height="13.5"
            rx="3.25"
            fill="#D1FAE5"
          />
          <path
            d="M33 17L34.4 21.1L38.5 22.5L34.4 23.9L33 28L31.6 23.9L27.5 22.5L31.6 21.1L33 17Z"
            fill="#F4E8BC"
          />
          <circle cx="24.25" cy="32" r="2.75" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );

    /* 6. DiscipleOS: warm sanctuary arch + cross negative-space glow */
    case "discipleos":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={cn("shrink-0", className)}
        >
          <defs>
            <linearGradient
              id={`discipleos-${uid}`}
              x1="6"
              y1="4"
              x2="42"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#006241" />
              <stop offset="100%" stopColor="#0B4F37" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill={`url(#discipleos-${uid})`} />
          {/* Graceful arch & warm gold cross/community center */}
          <path
            d="M15 35V23C15 18.0294 19.0294 14 24 14C28.9706 14 33 18.0294 33 23V35"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M24 18.5V33.5M19 23.5H29"
            stroke="#F4E8BC"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );

    /* 7. Swiftly School Systems: crisp open book + academic crest */
    case "swiftly-school-systems":
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={cn("shrink-0", className)}
        >
          <defs>
            <linearGradient
              id={`school-${uid}`}
              x1="4"
              y1="4"
              x2="44"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#047857" />
              <stop offset="100%" stopColor="#006241" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="14" fill={`url(#school-${uid})`} />
          {/* Open book wings + golden spark above */}
          <path
            d="M24 21.5C21.2 18.8 16.5 18.2 12.5 19.5V33.5C16.5 32.2 21.2 32.8 24 35.5C26.8 32.8 31.5 32.2 35.5 33.5V19.5C31.5 18.2 26.8 18.8 24 21.5Z"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M24 21.5V35.5" stroke="#A7F3D0" strokeWidth="2.4" />
          <polygon points="24,10.5 28.5,14 24,17.5 19.5,14" fill="#F4E8BC" />
        </svg>
      );
  }
}
