import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const revealFrom = { autoAlpha: 0, y: 22 };
const revealTo = { autoAlpha: 1, y: 0, duration: 0.72, stagger: 0.1, ease: "power2.out" };
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (reducedMotion.matches) {
  gsap.set(".reveal", { clearProps: "all" });
} else {
  document.documentElement.classList.add("js-motion");
  gsap.set(".reveal", revealFrom);

  const homeHero = document.querySelector(".home-hero");
  const homeHeroReveals = homeHero?.querySelectorAll(".reveal");

  if (homeHeroReveals?.length) {
    gsap.timeline().fromTo(homeHeroReveals, revealFrom, revealTo);
  }

  const scrollGroups = [
    ".home-overview",
    ".featured-section",
    ".festival-band",
    ".page-hero",
    ".landmark-grid",
    ".event-list",
    ".festival-note",
    ".visitor-layout",
  ];

  scrollGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((section) => {
      const reveals = section.querySelectorAll(".reveal");
      if (!reveals.length) return;

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      }).fromTo(reveals, revealFrom, revealTo);
    });
  });

  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
}