"use client";

import { useState } from "react";
import { ActionPill } from "./ActionPill";
import { Reveal } from "./Reveal";

interface CaseStudy {
  id: string;
  tag: string;
  brand: string;
  logo: string;
  description: string;
  bgClass: string;
  accentColor: string;
  metrics: { value: string; label: string }[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "vtiger",
    tag: "Website",
    brand: "Vtiger CRM",
    logo: "/images/home/df590.png",
    description:
      "Vtiger started in 2004 with offices in San Francisco, California and Bangalore, India. At that time Vtiger rallied a community together to democratize CRM software through open source CRM.",
    bgClass: "bg-[#cfe8da]",
    accentColor: "text-[#365e48]",
    metrics: [
      { value: "12K+", label: "qualified leads generated" },
      { value: "3.5x", label: "return on ad spend" },
      { value: "65%", label: "organic traffic growth" },
    ],
  },
  {
    id: "suvetah",
    tag: "Digital Marketing",
    brand: "Suvetah",
    logo: "/images/home/c1fa9.png",
    description:
      "Suvetah is a sustainable textile and fabric brand dedicated to eco-friendly fashion and responsible production.",
    bgClass: "bg-[#e8dccb]",
    accentColor: "text-[#665440]",
    metrics: [
      { value: "20K", label: "audience reached" },
      { value: "120%", label: "growth in website visits" },
      { value: "80K", label: "total interactions" },
    ],
  },
  {
    id: "imc",
    tag: "Website",
    brand: "India Mobile Congress",
    logo: "/images/home/94509.png",
    description:
      "India Mobile Congress (IMC) is the largest telecom, media and technology forum in South Asia, jointly organised by the Department of Telecommunications (DoT)",
    bgClass: "bg-[#d3e7f2]",
    accentColor: "text-[#184898]",
    metrics: [
      { value: "7+", label: "integrated digital solutions" },
      { value: "5+", label: "digitised workflows" },
      { value: "99%", label: "website availability" },
    ],
  },
];

export function CaseStudiesSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative w-full overflow-hidden bg-white py-[80px] xl:py-[120px]"
    >
      <div className="mx-auto flex max-w-[1520px] flex-col items-center gap-[40px] px-6">
        <Reveal variant="up" className="flex max-w-[900px] flex-col items-center gap-[15px] text-center">
          <h2 id="case-studies-heading" className="text-[#111111]">
            <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
              Beyond the Brief,
            </span>
            <span className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
              Real Stories. Real Impact.
            </span>
          </h2>
          <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
            Every partnership starts with a challenge and creates an
            opportunity. Explore the stories, strategies, and outcomes behind
            the brands we&apos;ve helped move forward.
          </p>
        </Reveal>

        {/* 3-card showcase matching Figma */}
        <Reveal variant="card" delay={120} className="grid w-full grid-cols-1 items-stretch gap-[20px] lg:grid-cols-3">
          {CASE_STUDIES.map((cs, idx) => {
            const isFocused = idx === activeIndex;
            return (
              <article
                key={cs.id}
                onClick={() => setActiveIndex(idx)}
                className={`flex cursor-pointer flex-col justify-between rounded-[24px] p-[32px] transition-all duration-300 ${cs.bgClass} ${
                  isFocused
                    ? "ring-1 ring-black/15 shadow-lg lg:scale-[1.02]"
                    : "opacity-90 hover:opacity-100"
                }`}
              >
                <div className="flex flex-col gap-[20px]">
                  <div className="flex items-center justify-between gap-4">
                    <img
                      src={cs.logo}
                      alt={cs.brand}
                      className="h-[36px] w-auto object-contain"
                    />
                    <span className="rounded-full bg-white/75 px-[12px] py-[4px] text-[12px] font-medium leading-[18px] tracking-[0.5px] text-[#111111]">
                      {cs.tag}
                    </span>
                  </div>

                  <p className="text-[16px] font-normal leading-[26px] text-[#2b2b2b]">
                    {cs.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-6">
                  <div className="grid grid-cols-3 gap-4 border-t border-black/10 pt-5">
                    {cs.metrics.map((metric) => (
                      <div key={metric.label} className="flex flex-col gap-1">
                        <span
                          className={`text-[30px] font-bold leading-[1.1] md:text-[36px] ${cs.accentColor}`}
                        >
                          {metric.value}
                        </span>
                        <span className="text-[12px] font-medium leading-[16px] text-[#3a3a3a]">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div>
                    <ActionPill href="#contact">View Project</ActionPill>
                  </div>
                </div>
              </article>
            );
          })}
        </Reveal>

        {/* Carousel indicator dots */}
        <div className="flex items-center gap-2">
          {CASE_STUDIES.map((cs, idx) => (
            <button
              key={cs.id}
              type="button"
              aria-label={`Highlight ${cs.brand} case study`}
              onClick={() => setActiveIndex(idx)}
              className={`h-[8px] cursor-pointer rounded-full transition-all ${
                idx === activeIndex ? "w-[24px] bg-[#111111]" : "w-[8px] bg-black/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

