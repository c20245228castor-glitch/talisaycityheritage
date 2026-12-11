import { gsap } from "gsap";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion) {
  document.documentElement.classList.add("js-motion");
  gsap.fromTo(
    ".reveal",
    { autoAlpha: 0, y: 18 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.72,
      stagger: 0.08,
      ease: "power2.out",
      clearProps: "transform",
    },
  );
}