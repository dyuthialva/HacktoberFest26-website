'use client';

import React from 'react';

/**
 * Button — Hacktoberfest 2026 Signature Neo-Brutalist Component
 * ------------------------------------------------------------------
 * Matches hacktoberfest.com's exact button physics:
 *   - 2px solid #10201d border
 *   - Offset hard drop shadow: 5px 5px 0 #671912 (or #2e4742 / #8a5d13)
 *   - Martian Mono font with uppercase tracking
 *   - Tactile press animation: hover translates (2px, 2px) and shrinks shadow
 *     to (3px, 3px); active translates (4px, 4px) and collapses shadow.
 * ------------------------------------------------------------------
 */

type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'dark' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  target?: string;
  rel?: string;
  icon?: React.ReactNode;
  onLight?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-[0.72rem] gap-1.5 min-h-[38px]',
  md: 'px-5 py-3 text-[0.82rem] gap-2 min-h-[48px]',
  lg: 'px-7 py-3.5 text-[0.88rem] gap-2.5 min-h-[54px]',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  icon,
  onLight = false,
  isLoading = false,
  fullWidth = false,
  disabled,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const base = `
    group
    relative
    inline-flex
    items-center
    justify-center
    font-mono
    font-bold
    uppercase
    tracking-[0.06em]
    text-center
    no-underline
    cursor-pointer
    border-2
    border-[#10201d]
    transition-all
    duration-150
    ease-out
    select-none
    disabled:pointer-events-none
    disabled:opacity-50
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-[#e53927]
    focus-visible:ring-offset-2
    ${fullWidth ? 'w-full' : ''}
  `;

  // Specific Hacktoberfest button treatments
  let variantStyle = '';
  switch (variant) {
    case 'primary':
      variantStyle = `
        bg-[#e97b77]
        text-[#10201d]
        shadow-[5px_5px_0_#671912]
        hover:translate-x-[2px]
        hover:translate-y-[2px]
        hover:shadow-[3px_3px_0_#671912]
        active:translate-x-[4px]
        active:translate-y-[4px]
        active:shadow-[1px_1px_0_#671912]
      `;
      break;
    case 'secondary':
      variantStyle = onLight
        ? `
          bg-transparent
          text-[#10201d]
          border-[#10201d]
          shadow-[5px_5px_0_#2e4742]
          hover:bg-[#f7f7f2]
          hover:translate-x-[2px]
          hover:translate-y-[2px]
          hover:shadow-[3px_3px_0_#2e4742]
          active:translate-x-[4px]
          active:translate-y-[4px]
          active:shadow-[1px_1px_0_#2e4742]
        `
        : `
          bg-transparent
          text-[#f7f7f2]
          border-[rgba(255,255,255,0.72)]
          shadow-[5px_5px_0_#2e4742]
          hover:text-[#10201d]
          hover:bg-[#f7f7f2]
          hover:border-[#10201d]
          hover:translate-x-[2px]
          hover:translate-y-[2px]
          hover:shadow-[3px_3px_0_#2e4742]
          active:translate-x-[4px]
          active:translate-y-[4px]
          active:shadow-[1px_1px_0_#2e4742]
        `;
      break;
    case 'gold':
      variantStyle = `
        bg-[#f5b726]
        text-[#10201d]
        shadow-[5px_5px_0_#8a5d13]
        hover:translate-x-[2px]
        hover:translate-y-[2px]
        hover:shadow-[3px_3px_0_#8a5d13]
        active:translate-x-[4px]
        active:translate-y-[4px]
        active:shadow-[1px_1px_0_#8a5d13]
      `;
      break;
    case 'dark':
      variantStyle = `
        bg-[#10201d]
        text-[#f7f7f2]
        shadow-[5px_5px_0_#671912]
        hover:translate-x-[2px]
        hover:translate-y-[2px]
        hover:shadow-[3px_3px_0_#671912]
        active:translate-x-[4px]
        active:translate-y-[4px]
        active:shadow-[1px_1px_0_#671912]
      `;
      break;
    case 'ghost':
      variantStyle = onLight
        ? `
          bg-transparent
          border-transparent
          text-[#10201d]
          hover:bg-[#10201d]/5
          hover:border-[#10201d]/20
        `
        : `
          bg-transparent
          border-transparent
          text-[#f7f7f2]
          hover:bg-white/10
          hover:border-white/20
        `;
      break;
  }

  const classes = `${base} ${sizeClasses[size]} ${variantStyle} ${className}`;

  const content = (
    <>
      {isLoading && (
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}

      <span>{children}</span>

      {icon && !isLoading && (
        <span
          aria-hidden="true"
          className="inline-flex transition-transform duration-150 group-hover:translate-x-0.5"
        >
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' && !rel ? 'noopener noreferrer' : rel}
        className={classes}
        aria-disabled={disabled}
        onClick={disabled ? (e) => e.preventDefault() : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      disabled={disabled || isLoading}
      {...rest}
    >
      {content}
    </button>
  );
}