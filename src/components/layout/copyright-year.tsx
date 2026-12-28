"use client";

import { useEffect, useState } from "react";

/**
 * Renders the current year for the footer copyright.
 *
 * The value is read after mount instead of during render because
 * Next.js (cacheComponents) blocks `new Date()` while prerendering
 * static HTML. Reading it in an effect keeps the build deterministic
 * and avoids hydration mismatches.
 */
const CopyrightYear = () => {
  const [year, setYear] = useState<string>("");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return <>{year}</>;
};

export default CopyrightYear;
