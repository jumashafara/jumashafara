"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Everything marked data-pop pops in when it is scrolled to.
 * Only what is still below the screen is hidden first, so nothing flashes and the page works without JavaScript.
 */
export function PopIn() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.replace("pop-wait", "pop");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    for (const item of document.querySelectorAll("[data-pop]")) {
      if (item.getBoundingClientRect().top < innerHeight) continue;
      item.classList.add("pop-wait");
      observer.observe(item);
    }
    return () => {
      observer.disconnect();
      document.querySelectorAll(".pop-wait").forEach((item) => item.classList.remove("pop-wait"));
    };
  }, [path]);

  return null;
}
