import React, { useRef, useState, useEffect } from 'react';
import { getDisplacementFilter } from '../utils/displacementUtils';

interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  radius?: number;
  depth?: number;
  className?: string;
}

export const LiquidButton: React.FC<LiquidButtonProps> = ({
  children,
  variant = 'secondary',
  radius = 8,
  depth = 6,
  className = '',
  disabled,
  onClick,
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [filterUrl, setFilterUrl] = useState<string>('');
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const updateFilter = () => {
      const rect = el.getBoundingClientRect();
      const width = Math.max(20, Math.ceil(rect.width));
      const height = Math.max(20, Math.ceil(rect.height));

      try {
        const url = getDisplacementFilter({
          height,
          width,
          radius,
          depth: isPressed ? depth * 1.5 : depth,
          strength: 28,
          chromaticAberration: 1.5,
        });
        setFilterUrl(url);
      } catch (e) {
        console.warn('Filter error:', e);
      }
    };

    updateFilter();
  }, [radius, depth, isPressed]);

  const bgStyles: Record<string, string> = {
    primary: 'rgba(34, 197, 94, 0.85)',
    secondary: 'rgba(25, 30, 36, 0.65)',
    ghost: 'rgba(20, 24, 28, 0.40)',
    danger: 'rgba(220, 38, 38, 0.75)',
  };

  const textStyles: Record<string, string> = {
    primary: 'text-black font-semibold',
    secondary: 'text-neutral-200 hover:text-white',
    ghost: 'text-neutral-400 hover:text-neutral-100',
    danger: 'text-white font-medium',
  };

  const borderStyles: Record<string, string> = {
    primary: '1px solid rgba(255, 255, 255, 0.4)',
    secondary: '1px solid rgba(255, 255, 255, 0.16)',
    ghost: '1px solid rgba(255, 255, 255, 0.08)',
    danger: '1px solid rgba(255, 255, 255, 0.25)',
  };

  const backdrop = filterUrl
    ? `blur(2px) url('${filterUrl}') blur(3px) brightness(1.15) saturate(1.3)`
    : 'blur(12px)';

  return (
    <button
      ref={buttonRef}
      disabled={disabled}
      onClick={onClick}
      onMouseDown={() => !disabled && setIsPressed(true)}
      onMouseUp={() => !disabled && setIsPressed(false)}
      onMouseLeave={() => !disabled && setIsPressed(false)}
      style={{
        borderRadius: `${radius}px`,
        background: bgStyles[variant],
        backdropFilter: backdrop,
        WebkitBackdropFilter: backdrop,
        border: borderStyles[variant],
        boxShadow: variant === 'primary'
          ? 'inset 1px 1px 1px 0px rgba(255, 255, 255, 0.6), 0 4px 16px rgba(34, 197, 94, 0.25)'
          : 'inset 1px 1px 1px 0px rgba(255, 255, 255, 0.2), inset -1px -1px 1px 0px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.25)',
        transform: isPressed ? 'scale(0.97)' : 'none',
        transition: 'transform 0.1s ease, box-shadow 0.15s ease, background 0.15s ease',
      }}
      className={`relative inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs select-none disabled:opacity-40 disabled:cursor-not-allowed ${textStyles[variant]} ${className}`}
      {...props}
    >
      <div className="relative z-10 flex items-center gap-1.5">{children}</div>
    </button>
  );
};
