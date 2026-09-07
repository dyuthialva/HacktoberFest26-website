'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

type TreeProps = {
  className?: string;
  scale?: number;
  opacity?: number;

  treeRef?: React.RefObject<HTMLDivElement | null>;

  sway?: boolean;
  swayAmount?: number;
  swayDuration?: number;

  variant?: 'dark' | 'mid' | 'light';
};

export default function Tree({
  className = '',
  scale = 1,
  opacity = 1,
  treeRef,

  sway = true,
  swayAmount = 1,
  swayDuration = 5,

  variant = 'dark',
}: TreeProps) {
  const internalRef = useRef<HTMLDivElement | null>(null);
  const artworkRef = useRef<HTMLDivElement | null>(null);

  const scrollRef = treeRef ?? internalRef;

  useEffect(() => {
    if (!sway || !artworkRef.current) {
      return;
    }

    const animation = gsap.to(artworkRef.current, {
      rotation: swayAmount,
      duration: swayDuration,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });

    return () => {
      animation.kill();
    };
  }, [sway, swayAmount, swayDuration]);

  const colors = {
    dark: {
      trunk: '#3B5A46',
      crown: '#4C7A5C',
      light: '#6B9B76',
      shadow: '#3A5240',
    },

    mid: {
      trunk: '#5C8268',
      crown: '#6B9B76',
      light: '#8FC098',
      shadow: '#5C8268',
    },

    light: {
      trunk: '#6B9B76',
      crown: '#8FC098',
      light: '#A9CFA9',
      shadow: '#6B9B76',
    },
  };

  const color = colors[variant];

  return (
    <div
      ref={scrollRef}
      className={`absolute pointer-events-none ${className}`}
      style={{
        opacity,
        transformOrigin: 'bottom center',
        transform: `scale(${scale})`,
      }}
    >
      <div
        ref={artworkRef}
        className="h-full w-full"
        style={{
          transformOrigin: 'bottom center',
        }}
      >
        <svg
          viewBox="0 0 240 500"
          className="h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* =========================================
              TRUNK
          ========================================= */}

          <path
            d="
              M106 500
              C106 445 110 395 111 345
              C112 290 114 220 116 150
              C117 105 118 65 120 38

              L137 38

              C139 75 140 115 141 155
              C142 220 144 290 145 345
              C147 400 151 450 155 500

              Z
            "
            fill={color.trunk}
          />

          {/* =========================================
              MAIN TREE CROWN
          ========================================= */}

          <path
            d="
              M120 30

              C101 47 88 65 91 84
              C70 87 55 101 59 120
              C39 126 33 143 43 158
              C22 169 27 190 48 198
              C29 216 39 239 63 241
              C48 263 61 284 86 282
              C76 309 94 327 115 315

              C119 337 134 340 143 316

              C165 328 184 308 174 282
              C199 284 214 262 197 241
              C222 239 231 216 211 198
              C232 190 236 169 215 158
              C225 143 219 126 199 120
              C203 101 188 87 169 84
              C172 64 151 45 120 30

              Z
            "
            fill={color.crown}
          />

          {/* =========================================
              LEFT LIGHT FOLIAGE
          ========================================= */}

          <path
            d="
              M120 55

              C101 69 94 87 98 103
              C82 108 75 123 83 136
              C67 146 71 164 88 169
              C73 182 78 200 96 202
              C84 220 95 238 112 235
              C105 256 113 271 123 267

              L123 55

              Z
            "
            fill={color.light}
            opacity="0.72"
          />

          {/* =========================================
              RIGHT SHADOW FOLIAGE
          ========================================= */}

          <path
            d="
              M123 55

              C143 67 153 87 148 103
              C166 108 174 123 165 137
              C183 148 178 165 160 171
              C176 185 169 201 153 204
              C166 221 155 239 139 237
              C146 257 138 272 126 268

              Z
            "
            fill={color.shadow}
            opacity="0.9"
          />

          {/* =========================================
              LOWER FOLIAGE
          ========================================= */}

          <path
            d="
              M80 220
              C65 239 72 260 91 264
              C85 281 96 296 111 291
              C111 308 120 316 127 306
              C133 316 145 308 145 291
              C160 297 172 281 165 264
              C185 259 190 238 175 220

              C151 236 102 236 80 220

              Z
            "
            fill={color.crown}
            opacity="0.9"
          />

          {/* =========================================
              BRANCHES
          ========================================= */}

          <path
            d="
              M117 244
              C98 229 82 212 68 194
            "
            stroke={color.trunk}
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="
              M141 249
              C160 232 177 213 191 193
            "
            stroke={color.trunk}
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="
              M115 195
              C100 182 89 169 81 154
            "
            stroke={color.trunk}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            opacity="0.8"
          />

          <path
            d="
              M142 194
              C157 181 168 166 176 151
            "
            stroke={color.trunk}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* =========================================
              SMALL LEAF DETAILS
          ========================================= */}

          <circle
            cx="75"
            cy="132"
            r="9"
            fill={color.light}
            opacity="0.6"
          />

          <circle
            cx="185"
            cy="137"
            r="10"
            fill={color.shadow}
            opacity="0.7"
          />

          <circle
            cx="91"
            cy="103"
            r="7"
            fill={color.light}
            opacity="0.65"
          />

          <circle
            cx="159"
            cy="102"
            r="8"
            fill={color.shadow}
            opacity="0.65"
          />
        </svg>
      </div>
    </div>
  );
}