
"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * A client component that scrolls the window to the top on route changes.
 * This is useful for multi-step forms where each step is a new page.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // This component does not render anything
}
