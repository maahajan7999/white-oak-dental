import React from 'react';
import { CLINIC_DETAILS } from '../data/clinicData';

type IllustrationVariant = 'doctor' | 'map';

interface SimpleLineIllustrationProps {
  variant: IllustrationVariant;
  label?: string;
  caption?: string;
  darkSurface?: boolean;
  className?: string;
}

export const SimpleLineIllustration: React.FC<SimpleLineIllustrationProps> = ({
  variant,
  label,
  caption,
  darkSurface = false,
  className = '',
}) => {
  const surfaceClasses = darkSurface
    ? 'bg-[#17191A] text-[#F6F6F3] border-[rgba(246,246,243,0.12)]'
    : 'bg-[#E3E5E3] text-[#0E0F10] border-[rgba(14,15,16,0.08)]';

  const strokeInk = darkSurface ? 'rgba(246, 246, 243, 0.34)' : 'rgba(14, 15, 16, 0.24)';
  const strokeSage = '#A9CDBF';
  const mutedText = darkSurface ? 'text-[#C5C8C6]' : 'text-[#4D4F4D]';

  return (
    <figure
      className={`overflow-hidden rounded-[28px] border flex flex-col justify-between select-none ${surfaceClasses} ${className}`}
      aria-label={label || (variant === 'doctor' ? CLINIC_DETAILS.doctorProfile : CLINIC_DETAILS.mapLabel)}
    >
      {/* Line illustration rendered in its own non-overlapping frame */}
      <div className="w-full flex-1 flex items-center justify-center p-4 sm:p-6">
        {variant === 'doctor' && (
          <svg
            viewBox="0 0 320 220"
            fill="none"
            className="w-full max-w-[280px] h-auto"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="docLineGlow" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#A9CDBF" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#A9CDBF" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="320" height="220" rx="16" fill="url(#docLineGlow)" />
            <circle cx="160" cy="84" r="32" stroke={strokeSage} strokeWidth="1.6" />
            <path
              d="M94 202 C94 156 122 130 160 130 C198 130 226 156 226 202"
              stroke={strokeInk}
              strokeWidth="1.5"
            />
            <path d="M140 134 L160 162 L180 134" stroke={strokeSage} strokeWidth="1.3" />
            <circle cx="160" cy="84" r="56" stroke={strokeInk} strokeWidth="0.85" />
          </svg>
        )}

        {variant === 'map' && (
          <svg
            viewBox="0 0 480 180"
            fill="none"
            className="w-full h-auto"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="mapLineGlow" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#A9CDBF" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#A9CDBF" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="480" height="180" rx="14" fill="url(#mapLineGlow)" />
            <path
              d="M0 60 H480 M0 120 H480 M120 0 V180 M240 0 V180 M360 0 V180"
              stroke={strokeInk}
              strokeWidth="0.9"
            />
            <path
              d="M28 158 C128 122 204 100 310 72 C368 56 422 36 462 18"
              stroke={strokeInk}
              strokeWidth="1.4"
            />
            <circle cx="240" cy="90" r="24" stroke={strokeSage} strokeWidth="1.5" />
            <circle cx="240" cy="90" r="6" fill={strokeSage} stroke="#0E0F10" strokeWidth="1.5" />
          </svg>
        )}
      </div>

      {(label || caption) && (
        <figcaption
          className={`px-6 pb-5 pt-3 border-t ${
            darkSurface ? 'border-[rgba(246,246,243,0.08)]' : 'border-[rgba(14,15,16,0.08)]'
          }`}
        >
          {label && <p className="text-sm font-medium tracking-tight">{label}</p>}
          {caption && <p className={`mt-1 text-xs leading-relaxed ${mutedText}`}>{caption}</p>}
        </figcaption>
      )}
    </figure>
  );
};
