import React, { useEffect, useRef, useState } from 'react';
import { getDisplacementFilter } from '../utils/displacementUtils';

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  radius?: number;
  depth?: number;
  blur?: number;
  strength?: number;
  chromaticAberration?: number;
  backgroundColor?: string;
  className?: string;
  contentClassName?: string;
  interactive?: boolean;
}

// Detect SVG filter support in CSS backdrop-filter
function checkSvgFilterSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  const userAgent = navigator.userAgent.toLowerCase();
  const isChrome = /chrome|chromium|crios|edg/.test(userAgent) && !/firefox|fxios/.test(userAgent);
  return isChrome;
}

export const LiquidGlass: React.FC<LiquidGlassProps> = ({
  children,
  radius = 16,
  depth = 8,
  blur = 3,
  strength = 35,
  chromaticAberration = 2,
  backgroundColor = 'rgba(15, 20, 24, 0.45)',
  className = '',
  contentClassName = '',
  interactive = false,
  onClick,
  style,
  ...props
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [filterUrl, setFilterUrl] = useState<string>('');
  const [isPressed, setIsPressed] = useState(false);
  const [hasSvgSupport, setHasSvgSupport] = useState(true);

  useEffect(() => {
    setHasSvgSupport(checkSvgFilterSupport());
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !hasSvgSupport) return;

    let rafId: number;
    const updateFilter = () => {
      const rect = el.getBoundingClientRect();
      const width = Math.max(30, Math.ceil(rect.width));
      const height = Math.max(20, Math.ceil(rect.height));

      const currentDepth = isPressed ? depth * 1.4 : depth;

      try {
        const url = getDisplacementFilter({
          height,
          width,
          radius,
          depth: currentDepth,
          strength,
          chromaticAberration,
        });
        setFilterUrl(url);
      } catch (e) {
        console.warn('Displacement filter generation failed:', e);
      }
    };

    updateFilter();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(updateFilter);
      });
      resizeObserver.observe(el);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
    };
  }, [radius, depth, blur, strength, chromaticAberration, isPressed, hasSvgSupport]);

  const computedBackdropFilter = hasSvgSupport && filterUrl
    ? `blur(${blur / 2}px) url('${filterUrl}') blur(${blur}px) brightness(1.1) saturate(1.4)`
    : `blur(${Math.max(12, blur * 4)}px)`;

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      onMouseDown={() => interactive && setIsPressed(true)}
      onMouseUp={() => interactive && setIsPressed(false)}
      onMouseLeave={() => interactive && setIsPressed(false)}
      style={{
        borderRadius: `${radius}px`,
        background: backgroundColor,
        backdropFilter: computedBackdropFilter,
        WebkitBackdropFilter: computedBackdropFilter,
        boxShadow: `
          inset 1px 1px 1px 0px rgba(255, 255, 255, 0.25),
          inset -1px -1px 1px 0px rgba(255, 255, 255, 0.08),
          0px 8px 32px 0px rgba(0, 0, 0, 0.35)
        `,
        border: '1px solid rgba(255, 255, 255, 0.12)',
        transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.15s ease',
        transform: isPressed ? 'scale(0.985)' : 'none',
        ...style,
      }}
      className={`relative overflow-hidden ${interactive ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {/* Liquid specular edge reflection highlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-70 z-0"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.02) 40%, rgba(34,197,94,0.06) 100%)',
        }}
      />
      <div className={`relative z-10 ${contentClassName || 'w-full h-full'}`}>{children}</div>
    </div>
  );
};
