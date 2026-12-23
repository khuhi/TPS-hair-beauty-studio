import { useId, useState } from 'react';
import { BRAND_MEDIA, ThemeMode } from '../data/studioData';

interface TpsCrestLogoProps {
  theme: ThemeMode;
  className?: string;
}

export function TpsCrestLogo({ theme, className = 'w-10 h-10' }: TpsCrestLogoProps) {
  const rawId = useId();
  const pathId = `tps-crest-arc-${rawId.replace(/:/g, '')}`;
  const [imgFailed, setImgFailed] = useState(false);
  const isDark = theme === 'dark';

  if (!imgFailed) {
    return (
      <span
        className={`${className} shrink-0 rounded-full overflow-hidden inline-flex items-center justify-center shadow-sm ${
          isDark
            ? 'bg-royal-midnight border-[1.5px] border-luxury-gold/80 p-0.5'
            : 'bg-white border border-royal-midnight/15 p-0.5'
        }`}
      >
        <img
          src={BRAND_MEDIA.images.LOGO}
          alt="Transform Professional Salon Logo"
          className="w-full h-full rounded-full object-cover"
          onError={() => setImgFailed(true)}
        />
      </span>
    );
  }

  const bgFill = isDark ? '#0C1A35' : '#FFFFFF';
  const ringStroke = isDark ? '#D4AF37' : '#0C1A35';
  const topTextFill = isDark ? '#E5C478' : '#0C1A35';
  const monogramFill = isDark ? '#F9F6F0' : '#0C1A35';
  const subFill = isDark ? '#E5C478' : '#0C1A35';
  const barFill = isDark ? '#D4AF37' : '#0C1A35';
  const barTextFill = isDark ? '#0C1A35' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${className} shrink-0 drop-shadow-sm`}
      role="img"
      aria-label="Transform Professional Salon Crest"
    >
      <defs>
        <path id={pathId} d="M 15,50 A 35,35 0 1,1 85,50" />
      </defs>
      <circle cx="50" cy="50" r="47" fill={bgFill} stroke={ringStroke} strokeWidth="3.5" />
      <circle cx="50" cy="50" r="42" fill="none" stroke={ringStroke} strokeWidth="0.9" />
      <text
        fill={topTextFill}
        fontFamily="Montserrat, sans-serif"
        fontSize="6.1"
        fontWeight="700"
        letterSpacing="0.85"
      >
        <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
          TRANSFORM PROFESSIONAL SALON
        </textPath>
      </text>
      <text
        x="50"
        y="53"
        textAnchor="middle"
        fill={monogramFill}
        fontFamily="Playfair Display, Georgia, serif"
        fontStyle="italic"
        fontSize="27"
        fontWeight="700"
        letterSpacing="0.5"
      >
        TPS
      </text>
      <text
        x="50"
        y="64.5"
        textAnchor="middle"
        fill={subFill}
        fontFamily="Montserrat, sans-serif"
        fontSize="6.3"
        fontWeight="700"
        letterSpacing="0.9"
      >
        L&apos;ORÉAL
      </text>
      <rect x="20" y="67.5" width="60" height="8.5" rx="1.5" fill={barFill} />
      <text
        x="50"
        y="73.6"
        textAnchor="middle"
        fill={barTextFill}
        fontFamily="Montserrat, sans-serif"
        fontSize="5.2"
        fontWeight="700"
        letterSpacing="0.7"
      >
        PROFESSIONNEL
      </text>
      <text
        x="50"
        y="83"
        textAnchor="middle"
        fill={subFill}
        fontFamily="Montserrat, sans-serif"
        fontSize="5.2"
        fontWeight="600"
        letterSpacing="1.4"
      >
        PARIS
      </text>
    </svg>
  );
}
