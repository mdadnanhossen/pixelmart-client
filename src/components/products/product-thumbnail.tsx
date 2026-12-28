"use client";

import { useState, type ReactNode } from "react";

interface ProductThumbnailProps {
  /** Thumbnail URL from the product document (may be missing or broken) */
  src?: string | null;
  alt: string;
  /** Classes for the <img> — sizing / object-fit / transitions live here */
  imgClassName?: string;
  /** Rendered when there is no URL or the image genuinely fails to load */
  fallback: ReactNode;
}

/**
 * Product thumbnail with a graceful fallback.
 *
 * If the URL is missing, or the image request actually fails (404, DNS
 * error, decode error), the fallback placeholder is rendered instead of
 * the browser's broken-image icon. The failed URL is remembered so a
 * corrected/changed src retries automatically, and the original URL is
 * never modified.
 */
const ProductThumbnail = ({
  src,
  alt,
  imgClassName = "",
  fallback,
}: ProductThumbnailProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return <>{fallback}</>;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={imgClassName}
      onError={() => setFailedSrc(src)}
    />
  );
};

export default ProductThumbnail;
