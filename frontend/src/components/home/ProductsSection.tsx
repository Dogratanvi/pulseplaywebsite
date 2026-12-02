"use client";

import { useEffect, useRef } from "react";
import { ActionPill } from "./ActionPill";
import { Reveal } from "./Reveal";

const PRODUCTS = [
  {
    tag: "Community SaaS",
    title: "Thrico - Thriving Communities",
    description:
      "Turn fans, followers, members, customers, employees and alumni into active ambassadors. Gamified community infrastructure – social, commerce-ready platform – your audience, your data, your community.",
    image: "/images/home/a6fc8.png",
  },
  {
    tag: "AI",
    title: "AI Agents",
    description:
      "We build intelligent AI agents that think, act, and collaborate across sales, marketing, customer support, HR, finance, and operations — transforming complex workflows into smarter, faster, and more scalable business outcomes.",
    image: "/images/home/3f248.png",
  },
  {
    tag: "Event Management Tech",
    title: "Event Pulse",
    description:
      "Plan, manage, and deliver seamless events with one intelligent platform — from registrations and ticketing to scheduling, engagement, and real-time event management.",
    image: "/images/home/e2f00.png",
  },
  {
    tag: "Academia",
    title: "University Software's",
    description:
      "We build purpose-driven platforms that simplify scholarship management and modernize university admissions through seamless application workflows, structured group discussions, and efficient personal interview management.",
    image: "/images/home/f1ae9.png",
  },
  {
    tag: "Knowledge Hub",
    title: "Knowledge Management Portal",
    description:
      "Bring knowledge, documents, resources, and organizational expertise together in one intelligent hub — enabling seamless information discovery, stronger collaboration, and smarter decision-making.",
    image: "/images/home/febdd.png",
  },
];

export function ProductsSection() {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;

    const updateCards = () => {
      rafId = 0;
      const cards = cardRefs.current;
      const vh = window.innerHeight || 900;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        if (!card) continue;

        const rect = card.getBoundingClientRect();

        // Exit animation at top of viewport (receding 3D trapezoid like impactfloww)
        // Starts tilting as the card's top moves above 28% of viewport height
        const exitStart = vh * 0.28;
        const exitEnd = -rect.height * 0.65;
        let exitProgress = 0;
        if (rect.top < exitStart) {
          exitProgress = Math.min(
            Math.max((exitStart - rect.top) / Math.max(exitStart - exitEnd, 1), 0),
            1
          );
        }

        // Subtle entrance ease when entering from bottom
        const enterStart = vh * 1.05;
        const enterEnd = vh * 0.65;
        let enterProgress = 1;
        if (rect.top > enterEnd) {
          enterProgress = Math.min(
            Math.max((enterStart - rect.top) / Math.max(enterStart - enterEnd, 1), 0),
            1
          );
        }

        const rotateX = exitProgress * 26 - (1 - enterProgress) * 8;
        const scale = 1 - exitProgress * 0.14 - (1 - enterProgress) * 0.04;
        const opacity = Math.max(1 - exitProgress * 0.65, 0.25) * (0.4 + enterProgress * 0.6);

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateCards);
      }
    };

    updateCards();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative w-full overflow-hidden bg-white pb-[80px] pt-[50px] xl:pb-[120px]"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -left-[10%] top-[240px] h-[640px] w-[48%] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(249,220,196,0.9) 0%, rgba(249,220,196,0) 70%)",
          }}
        />
        <div
          className="absolute -right-[10%] top-0 h-[620px] w-[45%] rounded-full opacity-70 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(220,214,244,0.85) 0%, rgba(220,214,244,0) 70%)",
          }}
        />
        <div
          className="absolute left-[28%] top-[460px] h-[540px] w-[48%] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(207,232,218,0.9) 0%, rgba(207,232,218,0) 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center gap-[40px] px-6">
        <Reveal variant="up" className="flex max-w-[900px] flex-col items-center gap-[15px] text-center">
          <h2 id="products-heading" className="text-[#111111]">
            <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
              Products
            </span>
            <span className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
              For an Intelligent World.
            </span>
          </h2>
          <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
            From intelligent automation to connected experiences, our products
            harness Agentic AI to unlock new possibilities for people,
            businesses, and communities.
          </p>
        </Reveal>

        {/* Vertical 3D perspective scroll cards (non-overlapping, trapezoid exit tilt) */}
        <div className="flex w-full flex-col gap-[36px] md:gap-[48px]">
          {PRODUCTS.map((product, idx) => (
            <article
              key={product.title}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              style={{
                transformOrigin: "bottom center",
              }}
              className="group relative flex min-h-[420px] w-full flex-col justify-end overflow-hidden rounded-[24px] p-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.18)] will-change-[transform,opacity] sm:min-h-[500px] md:min-h-[600px] md:p-[40px]"
            >
              <img
                src={product.image}
                alt={product.title}
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/80"
              />
              <div className="relative z-10 flex max-w-[1064px] flex-col items-start gap-[16px]">
                <span className="inline-flex items-center justify-center rounded-full bg-white/10 px-[15px] py-[6px] text-[12px] font-medium leading-[18px] tracking-[0.5px] text-white backdrop-blur-sm">
                  {product.tag}
                </span>
                <div className="flex flex-col gap-[8px] text-white">
                  <h3 className="text-[28px] font-semibold leading-[1.15] md:text-[36px]">
                    {product.title}
                  </h3>
                  <p className="text-[16px] font-normal leading-[26px] text-white/95 md:text-[18px] md:leading-[30px]">
                    {product.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Reveal variant="up" delay={120}>
          <ActionPill href="#contact">View Products</ActionPill>
        </Reveal>
      </div>
    </section>
  );
}
