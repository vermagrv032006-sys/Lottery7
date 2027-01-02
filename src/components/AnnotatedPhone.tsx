import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { AnnotationStep, ArrowDirection } from '../data/siteData';

interface AnnotatedPhoneProps {
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt: string;
  steps: AnnotationStep[];
  reverse?: boolean;
}

const ARROW_ICON: Record<ArrowDirection, typeof ArrowDown> = {
  down: ArrowDown,
  up: ArrowUp,
  left: ArrowLeft,
  right: ArrowRight,
};

const NUDGE_CLASS: Record<ArrowDirection, string> = {
  down: 'arrow-nudge-down',
  up: 'arrow-nudge-up',
  left: 'arrow-nudge-left',
  right: 'arrow-nudge-right',
};

const FLEX_DIR_CLASS: Record<ArrowDirection, string> = {
  down: 'flex-col',
  up: 'flex-col-reverse',
  left: 'flex-row-reverse',
  right: 'flex-row',
};

/**
 * Animated Phone Screenshot with Clean On-Image Directional Arrows:
 * - Phone screenshot smoothly floats and scales subtly on hover
 * - Compact numbered animated arrows sit directly inside the screenshot pointing
 *   at the exact real input/button coordinates (zero random or crisscrossing lines)
 * - Highlight box glows softly around the focused control
 */
export function AnnotatedPhone({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  steps,
  reverse = false,
}: AnnotatedPhoneProps) {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      {/* Animated Phone Frame + Exact On-Image Animated Arrows */}
      <div className={`lg:col-span-5 flex justify-center ${reverse ? 'lg:order-2' : ''}`}>
        <div
          className={`animate-l7-phone relative w-[280px] sm:w-[310px] rounded-[30px] border-2 bg-gray-950 p-2 shadow-2xl ${
            activeId !== null ? 'border-brand' : 'border-gray-800'
          }`}
        >
          <div className="relative overflow-hidden rounded-[22px] bg-white">
            {!imgError ? (
              <img
                src={imageSrc}
                alt={imageAlt}
                width={589}
                height={1280}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="block w-full h-auto select-none"
                loading="lazy"
              />
            ) : (
              <div className="flex aspect-[9/19] w-full flex-col items-center justify-center bg-gradient-to-br from-red-50 via-white to-amber-50 p-6 text-center">
                <Smartphone className="h-10 w-10 text-brand mb-3" />
                <p className="font-display text-sm font-bold text-gray-900">{title}</p>
              </div>
            )}

            {/* Exact Highlight Box on Target Control */}
            {!imgError &&
              steps.map((step) => {
                if (!step.box) return null;
                const accent = step.color || '#E8453C';
                const isActive = activeId === step.id;
                const isDimmed = activeId !== null && !isActive;

                return (
                  <div
                    key={`box-${step.id}`}
                    style={{
                      left: `${step.box.left}%`,
                      top: `${step.box.top}%`,
                      width: `${step.box.width}%`,
                      height: `${step.box.height}%`,
                      borderColor: accent,
                      backgroundColor: isActive ? `${accent}24` : 'transparent',
                    }}
                    className={`pointer-events-none absolute rounded-md transition-all duration-200 ${
                      isActive
                        ? 'animate-box-glow border-[2.5px] opacity-100 z-10'
                        : isDimmed
                        ? 'border border-dashed opacity-0'
                        : 'border-[1.5px] border-dashed opacity-70'
                    }`}
                    aria-hidden="true"
                  />
                );
              })}

            {/* Exact On-Image Animated Directional Arrow Pins */}
            {!imgError &&
              steps.map((step, index) => {
                const accent = step.color || '#E8453C';
                const isActive = activeId === step.id;
                const isDimmed = activeId !== null && !isActive;
                const Icon = ARROW_ICON[step.dir];

                return (
                  <button
                    key={`pin-${step.id}`}
                    type="button"
                    onMouseEnter={() => setActiveId(step.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onClick={() => setActiveId(isActive ? null : step.id)}
                    aria-label={`Step ${step.id}: ${step.title}`}
                    style={{
                      left: `${step.x}%`,
                      top: `${step.y}%`,
                      animationDelay: `${index * 0.16}s`,
                    }}
                    className={`absolute flex items-center justify-center gap-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-full ${
                      NUDGE_CLASS[step.dir]
                    } ${FLEX_DIR_CLASS[step.dir]} ${
                      isActive
                        ? 'z-30 opacity-100 scale-115'
                        : isDimmed
                        ? 'z-10 opacity-30'
                        : 'z-20 opacity-100 hover:scale-110'
                    } transition-opacity duration-200`}
                  >
                    {/* Numbered Badge with Radar Pulse */}
                    <span className="relative flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center">
                      <span
                        style={{
                          backgroundColor: accent,
                          animationDelay: `${index * 0.25}s`,
                        }}
                        className={`animate-pin-radar absolute inset-0 rounded-full ${
                          isActive ? 'opacity-90' : 'opacity-60'
                        }`}
                      />
                      <span
                        style={{ backgroundColor: accent }}
                        className="relative flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border-2 border-white text-[10px] sm:text-[11px] font-extrabold text-white shadow-lg tabular-nums leading-none"
                      >
                        {step.id}
                      </span>
                    </span>

                    {/* Bold White-Outlined Animated Pointer Arrow */}
                    <span
                      style={{ color: accent }}
                      className="flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-md"
                    >
                      <Icon className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
          </div>
        </div>
      </div>

      {/* Step Cards */}
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
        <div className="mb-6">
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">{subtitle}</p>
          )}
        </div>

        <ol className="space-y-3">
          {steps.map((step) => {
            const isActive = activeId === step.id;
            const accent = step.color || '#E8453C';
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(step.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onClick={() => setActiveId(isActive ? null : step.id)}
                  className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'border-brand bg-red-50/70 shadow-sm translate-x-1'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/80'
                  }`}
                >
                  <span
                    style={{ backgroundColor: accent }}
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white tabular-nums shadow-sm"
                  >
                    {step.id}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base font-bold text-gray-900">
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">
                      {step.detail}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
