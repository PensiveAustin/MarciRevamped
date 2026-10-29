"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

/**
 * next/image + graceful failure. Photos come from the original site's CDN; if
 * one ever fails to load we remove the broken <img> so the parent's designed
 * background (forest gradient + ridge lines) shows instead of a broken icon.
 */
export function RemotePhoto({ alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Image
      {...props}
      alt={alt}
      ref={(el) => {
        // Covers the case where the image already failed before hydration.
        if (el && el.complete && el.naturalWidth === 0) setFailed(true);
      }}
      onError={() => setFailed(true)}
    />
  );
}
