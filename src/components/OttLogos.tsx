import type { OttId } from "@/data/ottPlans";
import { cn } from "@/lib/utils";

interface OttLogoProps {
  id: OttId;
  className?: string;
}

const FRAME =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#121212] ring-1 ring-[#ece7dd]/18";

export function OttLogo({ id, className }: OttLogoProps) {
  switch (id) {
    case "netflix":
      return (
        <div className={cn(FRAME, className)} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6">
            <path fill="#B1060F" d="M5 3h4v18H5z" />
            <path fill="#B1060F" d="M15 3h4v18h-4z" />
            <path fill="#E50914" d="M5 3h4l10 18h-4z" />
          </svg>
        </div>
      );
    case "prime":
      return (
        <div className={cn(FRAME, className)} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6">
            <path
              fill="#00A8E1"
              d="M5 14.5c4.5 3 9.5 3 14 0"
              stroke="#00A8E1"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              fill="none"
              stroke="#00A8E1"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.2 13.3l2.2 1.1-.8 2.3"
            />
            <polygon fill="#ece7dd" points="9.5,6.5 16,10 9.5,13.5" />
          </svg>
        </div>
      );
    case "youtube":
      return (
        <div className={cn(FRAME, className)} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6">
            <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="#FF0033" />
            <polygon fill="#ece7dd" points="10,9 15.5,12 10,15" />
          </svg>
        </div>
      );
    case "hotstar":
      return (
        <div className={cn(FRAME, className)} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6">
            <path
              fill="#38BDF8"
              d="M12 2.5l2.45 6.1 6.55.55-5 4.25 1.55 6.4L12 16.35 6.45 19.8 8 13.4l-5-4.25 6.55-.55z"
            />
            <circle cx="12" cy="12" r="2.2" fill="#141414" />
          </svg>
        </div>
      );
    case "sonyliv":
      return (
        <div className={cn(FRAME, className)} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6">
            <rect
              x="3"
              y="4"
              width="18"
              height="16"
              rx="4.5"
              fill="#F59E0B"
              fillOpacity="0.16"
              stroke="#FBBF24"
              strokeWidth="1.6"
            />
            <text
              x="12"
              y="14.5"
              textAnchor="middle"
              fill="#FCD34D"
              fontSize="7.5"
              fontWeight="800"
              fontFamily="Space Grotesk, sans-serif"
            >
              LIV
            </text>
          </svg>
        </div>
      );
    case "zee5":
      return (
        <div className={cn(FRAME, className)} aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6">
            <circle cx="12" cy="12" r="9" fill="none" stroke="#C084FC" strokeWidth="1.8" />
            <text
              x="12"
              y="14.6"
              textAnchor="middle"
              fill="#ece7dd"
              fontSize="7.8"
              fontWeight="800"
              fontFamily="Space Grotesk, sans-serif"
            >
              Z5
            </text>
          </svg>
        </div>
      );
  }
}
