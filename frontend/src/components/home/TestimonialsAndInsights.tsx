"use client";

import { useState } from "react";
import { ActionPill } from "./ActionPill";
import { Reveal } from "./Reveal";

const TESTIMONIALS = [
  { name: "Sreenivas Kanumuru", role: "CEO | Vtiger CRM", image: "/images/home/ac965.png" },
  { name: "Niranjan Reddy", role: "President | ANG Infotech", image: "/images/home/b68f5.png" },
  { name: "Jennifer Baxtrom", role: "Owner | Baxtrom Consulting Services", image: "/images/home/d5fef.png" },
  { name: "Nitin Chitkara", role: "CEO | Meta Materials Circular Markets (MMCM)", image: "/images/home/abea0.png" },
  { name: "Sauvik Banerjjee", role: "Group CTO | Rezolve Ai PLC", image: "/images/home/38dd5.png" },
  { name: "K Naresh Kumar", role: "Co Founder | Wealocity Analytics", image: "/images/home/84f32.png" },
  { name: "Zalak Naker", role: "Vice President (Client Relations) | Suvetah", image: "/images/home/6b01e.png" },
  { name: "Shaonie Maitrra", role: "The Builder | UNTAM3D", image: "/images/home/fa73b.png" },
  { name: "Maninder Singh N.", role: "Founder | Gamithya Consulting", image: "/images/home/af43e.png" },
  { name: "Sweta Bidwai", role: "Vice President | Tanmaya Wellness", image: "/images/home/0af7d.png" },
  { name: "Aidan Tappert", role: "Executive Assistant | McCarthy Duffy LLP", image: "/images/home/499ca.png" },
  { name: "Dr. Garima Biswas", role: "Consultant Physiotherapist Founder | Omansh Health and Fitness", image: "/images/home/5245f.png" },
  { name: "Tanmaya Varma", role: "Co-Founder & CEO | Prezien", image: "/images/home/4e6c7.png" },
  { name: "Hardik Patel", role: "Chief Financial Officer & Board Member", image: "/images/home/8bff2.png" },
];

const INSIGHTS = [
  {
    tag: "AI Agents",
    date: "Nov 30, 2026",
    readTime: "5 min read",
    title: "What Is Agentic AI? How Intelligent Agents Are Changing Business",
    excerpt:
      "Discover how AI agents move beyond traditional chatbots to understand goals, make decisions and execute multi-step business tasks with human oversight.",
    image: "/images/home/bd229.png",
    cardBg: "bg-[#f3f8f5]",
  },
  {
    tag: "AI & Marketing",
    date: "Sep 18, 2026",
    readTime: "6 min read",
    title: "AI Agents for Sales & Marketing: From Lead Generation to Conversion",
    excerpt:
      "Explore how intelligent AI agents can identify prospects, qualify leads, personalize customer interactions and optimize marketing campaigns to drive business growth.",
    image: "/images/home/c6ffc.png",
    cardBg: "bg-[#fdf3f4]",
  },
  {
    tag: "AI Automation",
    date: "Aug 27, 2026",
    readTime: "4 min read",
    title: "Beyond Automation: How Agentic AI Connects Your Business Workflows",
    excerpt:
      "Discover how connected AI agents work across business tools and teams to streamline operations, eliminate repetitive tasks and create smarter workflows.",
    image: "/images/home/e4994.png",
    cardBg: "bg-[#f7f3fb]",
  },
];

const TOPICS = ["Strategy", "Filming", "Editing", "Captions & posting"];

export function TestimonialsAndInsights() {
  const [mode, setMode] = useState<"Video" | "Written">("Video");

  return (
    <>
      {/* Testimonials Section */}
      <section
        aria-labelledby="testimonials-heading"
        className="w-full bg-white py-[80px] xl:py-[100px]"
      >
        <div className="mx-auto flex max-w-[1520px] flex-col items-center gap-[32px] px-6">
          <Reveal variant="up" className="flex max-w-[900px] flex-col items-center gap-[15px] text-center">
            <h2 id="testimonials-heading" className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                The Trust We&apos;ve Earned
              </span>
              <span className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Hear It From Our Clients.
              </span>
            </h2>
            <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
              Every partnership has a story. Discover how trust, collaboration,
              and shared ambition translate into lasting relationships and
              meaningful results.
            </p>
          </Reveal>

          {/* Video / Written pill toggle */}
          <div
            role="tablist"
            aria-label="Testimonial format"
            className="inline-flex items-center rounded-full border border-[rgba(17,17,17,0.1)] bg-[#f5f4f2] p-1"
          >
            {(["Video", "Written"] as const).map((tab) => {
              const active = mode === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setMode(tab)}
                  className={`cursor-pointer rounded-full px-6 py-2 text-[14px] font-semibold transition-all ${
                    active
                      ? "bg-[#161616] text-white shadow-sm"
                      : "text-[#555555] hover:text-[#111111]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* 2-row 7-col client portrait grid matching Figma */}
          <div className="grid w-full grid-cols-2 gap-[14px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {TESTIMONIALS.map((person, idx) => (
              <Reveal
                key={person.name}
                variant="up"
                delay={(idx % 7) * 55}
              >
                <article className="group relative aspect-[3/4] overflow-hidden rounded-[16px] bg-[#f5f4f2]">
                <img
                  src={person.image}
                  alt={person.name}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                />
                {mode === "Video" && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 flex size-[28px] items-center justify-center rounded-full bg-white/90 shadow-sm"
                  >
                    <img
                      alt=""
                      src="/images/home/3dce8.svg"
                      className="size-[12px]"
                    />
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                  <h3 className="text-[14px] font-semibold leading-[1.2]">
                    {person.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[11px] font-normal leading-[1.35] text-white/80">
                    {person.role}
                  </p>
                </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Insights / Blog Section */}
      <section
        id="insights"
        aria-labelledby="insights-heading"
        className="w-full bg-white py-[80px] xl:py-[110px]"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[40px] px-6">
          <Reveal variant="blur" className="flex max-w-[900px] flex-col items-center gap-[15px] text-center">
            <h2 id="insights-heading" className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                Beyond the Trends,
              </span>
              <span className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Into What&apos;s Next.
              </span>
            </h2>
            <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
              Ideas, insights, and perspectives on strategy, creativity,
              technology, and AI — exploring what&apos;s changing, what matters,
              and what comes next.
            </p>
          </Reveal>

          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3">
            {INSIGHTS.map((post, idx) => (
              <Reveal key={post.title} variant="card" delay={idx * 90} className="flex">
                <article className="flex w-full flex-col overflow-hidden rounded-[20px] border border-[rgba(17,17,17,0.08)] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <div className={`relative h-[220px] w-full overflow-hidden ${post.cardBg} p-4`}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="size-full rounded-[12px] object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center justify-between text-[12px] font-medium leading-[18px] text-[#6f6f6f]">
                    <span className="rounded-full bg-[#f5f4f2] px-3 py-1 text-[#111111]">
                      {post.tag}
                    </span>
                    <span>
                      {post.date} · {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-semibold leading-[1.35] text-[#111111]">
                    {post.title}
                  </h3>
                  <p className="text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#6f6f6f]">
                    {post.excerpt}
                  </p>
                </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Topics strip */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-[14px] font-semibold text-[#111111]">
              More Topics
            </span>
            {TOPICS.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-[rgba(17,17,17,0.1)] bg-[#faf8f6] px-4 py-1.5 text-[12px] font-medium leading-[18px] tracking-[0.5px] text-[#3a3a3a]"
              >
                {topic}
              </span>
            ))}
          </div>

          <ActionPill href="#insights">View Blog</ActionPill>
        </div>
      </section>
    </>
  );
}

