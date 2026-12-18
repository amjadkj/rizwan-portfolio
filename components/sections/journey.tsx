"use client";

import * as React from "react";
import Timeline, { JourneyItem } from "@/components/ui/timeline";

const RIZWAN_TOP_JOURNEY: JourneyItem[] = [
  {
    id: "2018-june",
    year: "2018",
    month: "June",
    title: "Bachelor of Business Administration (BBA)",
    tag: "Bachelor's Degree",
    content: "Undergraduate degree blending Strategic Business Management, Finance, and Marketing.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "2023-october",
    year: "2023",
    month: "October",
    title: "M.S. in International Business Management",
    tag: "Master's Degree",
    content: "Global Business Strategy, Trade, and Management.",
    video: "/videos/ms.mp4",
  },
  {
    id: "2026-june",
    year: "2026",
    month: "June",
    title: "Welfare Officer",
    tag: "SOS Property Management Ltd",
    content: "Managed employee welfare, compliance, and reporting.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
  },
];

const RIZWAN_BOTTOM_JOURNEY: JourneyItem[] = [
  {
    id: "2021-august",
    year: "2021",
    month: "August",
    title: "Administrative Assistant",
    tag: "Bio Tech Fuels",
    content: "Managed business operations, invoicing, and finances.",
    image: "/images/manager.webp",
  },
  {
    id: "2025-june",
    year: "2025",
    month: "June",
    title: "Welfare Officer",
    tag: "Sharp Catering Hotels Ltd",
    content: "Enhanced workforce well-being and operational efficiency.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "2026-august",
    year: "2026",
    month: "August",
    title: "Aspiring Business Analyst",
    // tag: "Self Learned",
    content: "Optimized business processes through data-driven insights.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
  },
];

export function JourneySection() {
  return (
    <div className="relative w-full">
      {/* Pinned Horizontal GSAP Timeline */}
      <Timeline
        title="Career Trajectory"
        periodLabel="2017 — 2026"
        textColor="#F5EDED"
        mutedTextColor="#dac1c1"
        activeColor="#E5484D"
        backgroundColor="transparent"
        imageUrl="/images/hero-img2.webp"
        imageAlt="Rizwan Shaji Professional Advisory"
        topData={RIZWAN_TOP_JOURNEY}
        bottomData={RIZWAN_BOTTOM_JOURNEY}
        scrollDuration={1.3}
      />
    </div>
  );
}
