"use client";

import React from "react";
import { siteConfig } from "@/lib/data";

interface BrandLogoProps {
  compact?: boolean;
  inverted?: boolean;
}

/**
 * Vibrant full-color SVG recreation of the Children Place Ltd. brochure emblem:
 * Spiral + 5 joyful sunburst petals paired with colorful classy lettering & tagline.
 * Responsively scales on narrow mobile viewports (360px–414px) without clipping.
 */
export function BrandLogo({ compact = false, inverted = false }: BrandLogoProps) {
  const primary = inverted ? "#FFFDF9" : "#162B46";
  const coral = inverted ? "#FF8A75" : "#D44D37";
  const marigold = inverted ? "#FFD066" : "#E2A422";
  const teal = inverted ? "#5DD6C4" : "#1A8373";
  const sky = inverted ? "#7CC0FA" : "#2D70B3";
  const berry = inverted ? "#FF8CA8" : "#CF4A6A";
  const subtext = inverted ? "rgba(255, 253, 249, 0.78)" : "#56687A";

  return (
    <div className="inline-flex items-center gap-1.5 sm:gap-2.5 select-none min-w-0">
      {/* Joyful Sunburst Swirl Emblem from Brochure Cover */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${
          compact ? "w-6 h-6 sm:w-8 sm:h-8" : "w-6 h-6 min-[410px]:w-8 min-[410px]:h-8 sm:w-10 sm:h-10"
        }`}
      >
        <path
          d="M11 31C8.5 29.5 7.5 27.5 9 25.8C10.5 24.2 14.5 25.2 17.5 27.2C18.5 27.9 18.2 29.8 16.5 30.8C14.8 31.8 12.6 31.9 11 31Z"
          fill={sky}
        />
        <path
          d="M16.5 20.5C14.5 17.8 14.8 15 17 14C19.2 13 22 15.8 23.6 19.2C24.2 20.4 22.8 22.1 21 22.3C19.2 22.5 17.7 22 16.5 20.5Z"
          fill={coral}
        />
        <path
          d="M28.5 15.5C28 11.8 29.5 8.5 32 8.5C34.5 8.5 36 11.8 35.5 15.5C35.3 17.2 33.8 18.4 32 18.4C30.2 18.4 28.7 17.2 28.5 15.5Z"
          fill={marigold}
        />
        <path
          d="M41.2 19.2C42.8 15.8 45.6 13.2 47.8 14.2C50 15.2 50 18.2 47.8 20.8C46.5 22.3 44.8 22.7 43.2 22.3C41.5 21.9 40.5 20.5 41.2 19.2Z"
          fill={teal}
        />
        <path
          d="M47.8 27.2C50.8 25.2 54.5 24.4 55.8 26.2C57.1 28 55.8 30.2 53 31.4C51.2 32.1 49.2 31.9 47.8 30.8C46.5 29.7 46.7 28 47.8 27.2Z"
          fill={berry}
        />
        <path
          d="M36.5 38.5C36.5 41.2 34.3 43.2 31.5 43.2C28 43.2 25.5 40.4 25.5 37C25.5 32.6 29.2 29.4 33.6 29.4C39.2 29.4 43.2 33.8 43.2 39.2C43.2 45.8 37.8 50.8 31.2 50.8C23.8 50.8 18.5 45 18.5 37.6"
          stroke={primary}
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Colorful Playful-Classy Wordmark + Tagline */}
      <div className="flex flex-col leading-none min-w-0">
        <span
          className={`font-serif font-bold tracking-normal sm:tracking-[0.04em] whitespace-nowrap ${
            compact
              ? "text-sm sm:text-base"
              : "text-[11px] min-[390px]:text-[12.5px] min-[414px]:text-[13.5px] sm:text-lg lg:text-[1.18rem]"
          }`}
          style={{ color: primary }}
        >
          <span style={{ color: coral }}>C</span>
          <span>H</span>
          <span style={{ color: teal }}>I</span>
          <span>L</span>
          <span style={{ color: sky }}>D</span>
          <span>RE</span>
          <span style={{ color: marigold }}>N</span>
          <span> </span>
          <span style={{ color: berry }}>P</span>
          <span>L</span>
          <span style={{ color: teal }}>A</span>
          <span>C</span>
          <span style={{ color: coral }}>E</span>
          <span className="font-sans text-[0.72em] font-semibold tracking-wider opacity-85">
            {" "}
            LTD.
          </span>
        </span>
        {!compact && (
          <span
            className="mt-0.5 text-[7px] min-[390px]:text-[8px] sm:text-[10.5px] font-semibold tracking-[0.04em] sm:tracking-[0.09em] uppercase whitespace-nowrap"
            style={{ color: subtext }}
          >
            {siteConfig.brand.tagline.en}
          </span>
        )}
      </div>
    </div>
  );
}
