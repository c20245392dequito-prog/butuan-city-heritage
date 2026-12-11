import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
    // 1. Home intro timeline (only runs if the hero exists)
    if (document.querySelector(".hero")) {
        gsap
            .timeline({ defaults: { duration: 0.8, ease: "power3.out" } })
            .from(".hero-title", { y: 40, opacity: 0 })
            .from(".hero-tagline", { y: 30, opacity: 0 }, "-=0.4")
            .from(".hero-cta", { y: 20, opacity: 0 }, "-=0.4");
    }

    // 2. Inner-page header reveal (only runs on pages with a PageHeader)
    if (document.querySelector(".page-header")) {
        gsap.from(".page-header > div > *", {
            y: 30,
            opacity: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power2.out",
        });
    }

    // 3. Scroll reveal for every .reveal element
    gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true,
            },
        });
    });

    // 4. Scroll progress bar (scrub)
    if (document.querySelector("#scroll-progress")) {
        gsap.to("#scroll-progress", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
            },
        });
    }
});