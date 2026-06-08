import { useEffect, useState } from "react";

const HEADER_SCROLL_THRESHOLD = 12;

export function useScrolledHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > HEADER_SCROLL_THRESHOLD);
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return isScrolled;
}
