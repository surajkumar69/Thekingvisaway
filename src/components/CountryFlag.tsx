import type { VisaCountry } from "@/data/gallery";

export function CountryFlag({
  country,
  className = "h-3.5 w-5 rounded-[2px]",
}: {
  country: VisaCountry;
  className?: string;
}) {
  switch (country) {
    case "Australia":
      return (
        <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Flag of Australia">
          <rect width="60" height="30" fill="#00247D" />
          <clipPath id="cf-au-clip">
            <rect width="30" height="15" />
          </clipPath>
          <g clipPath="url(#cf-au-clip)">
            <path d="M0,0 L30,15 M30,0 L0,15" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M0,0 L30,15 M30,0 L0,15" stroke="#CF142B" strokeWidth="1.5" />
            <path d="M15,0 V15 M0,7.5 H30" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M15,0 V15 M0,7.5 H30" stroke="#CF142B" strokeWidth="3" />
          </g>
          <polygon
            fill="#FFFFFF"
            points="15,18.2 15.9,20.7 18.4,19.8 17.1,22 19.3,23.5 16.7,23.7 16.8,26.3 15,24.4 13.2,26.3 13.3,23.7 10.7,23.5 12.9,22 11.6,19.8 14.1,20.7"
          />
          <circle cx="45" cy="5.5" r="1.4" fill="#FFFFFF" />
          <circle cx="52" cy="11.5" r="1.4" fill="#FFFFFF" />
          <circle cx="45" cy="24.5" r="1.5" fill="#FFFFFF" />
          <circle cx="38" cy="13" r="1.35" fill="#FFFFFF" />
          <circle cx="48" cy="16.5" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case "New Zealand":
      return (
        <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Flag of New Zealand">
          <rect width="60" height="30" fill="#00247D" />
          <clipPath id="cf-nz-clip">
            <rect width="30" height="15" />
          </clipPath>
          <g clipPath="url(#cf-nz-clip)">
            <path d="M0,0 L30,15 M30,0 L0,15" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M0,0 L30,15 M30,0 L0,15" stroke="#CC142B" strokeWidth="1.5" />
            <path d="M15,0 V15 M0,7.5 H30" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M15,0 V15 M0,7.5 H30" stroke="#CC142B" strokeWidth="3" />
          </g>
          <circle cx="45" cy="6" r="2.1" fill="#FFFFFF" />
          <circle cx="45" cy="6" r="1.35" fill="#CC142B" />
          <circle cx="52" cy="12" r="2.1" fill="#FFFFFF" />
          <circle cx="52" cy="12" r="1.35" fill="#CC142B" />
          <circle cx="39" cy="13" r="1.9" fill="#FFFFFF" />
          <circle cx="39" cy="13" r="1.2" fill="#CC142B" />
          <circle cx="45" cy="23.5" r="2.3" fill="#FFFFFF" />
          <circle cx="45" cy="23.5" r="1.5" fill="#CC142B" />
        </svg>
      );
    case "United Kingdom":
      return (
        <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Flag of the United Kingdom">
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2.8" />
          <path d="M30,0 V30 M0,15 H60" stroke="#FFFFFF" strokeWidth="10" />
          <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
        </svg>
      );
    case "France":
      return (
        <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Flag of France">
          <rect width="20" height="30" x="0" fill="#002395" />
          <rect width="20" height="30" x="20" fill="#FFFFFF" />
          <rect width="20" height="30" x="40" fill="#ED2939" />
        </svg>
      );
    case "Italy":
      return (
        <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Flag of Italy">
          <rect width="20" height="30" x="0" fill="#009246" />
          <rect width="20" height="30" x="20" fill="#FFFFFF" />
          <rect width="20" height="30" x="40" fill="#CE2B37" />
        </svg>
      );
    case "Spain":
      return (
        <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Flag of Spain">
          <rect width="60" height="30" fill="#AA151B" />
          <rect width="60" height="15" y="7.5" fill="#F1BF00" />
          <rect width="6" height="8" x="12" y="11" rx="1.5" fill="#AA151B" opacity="0.85" />
          <rect width="3.5" height="3.5" x="13.25" y="12.5" rx="0.5" fill="#F1BF00" />
        </svg>
      );
    case "Serbia":
      return (
        <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Flag of Serbia">
          <rect width="60" height="10" y="0" fill="#C6363C" />
          <rect width="60" height="10" y="10" fill="#0C4076" />
          <rect width="60" height="10" y="20" fill="#FFFFFF" />
          <rect width="9" height="12" x="13" y="8" rx="2" fill="#C6363C" stroke="#E5B94E" strokeWidth="1" />
          <circle cx="17.5" cy="14" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case "Croatia":
      return (
        <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Flag of Croatia">
          <rect width="60" height="10" y="0" fill="#FF0000" />
          <rect width="60" height="10" y="10" fill="#FFFFFF" />
          <rect width="60" height="10" y="20" fill="#171796" />
          <rect width="10" height="11" x="25" y="9" rx="1.5" fill="#FFFFFF" stroke="#FF0000" strokeWidth="1" />
          <rect width="3" height="3" x="26" y="10" fill="#FF0000" />
          <rect width="3" height="3" x="31" y="10" fill="#FF0000" />
          <rect width="3" height="3" x="28.5" y="13" fill="#FF0000" />
          <rect width="3" height="3" x="26" y="16" fill="#FF0000" />
          <rect width="3" height="3" x="31" y="16" fill="#FF0000" />
        </svg>
      );
    case "Canada":
      return (
        <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Flag of Canada">
          <rect width="60" height="30" fill="#FF0000" />
          <rect width="30" height="30" x="15" fill="#FFFFFF" />
          <polygon
            fill="#FF0000"
            points="30,6 32,12 37,11 34,15 38,18 32.5,19 33,22 30.8,21.5 30.8,25 29.2,25 29.2,21.5 27,22 27.5,19 22,18 26,15 23,11 28,12"
          />
        </svg>
      );
  }
}
