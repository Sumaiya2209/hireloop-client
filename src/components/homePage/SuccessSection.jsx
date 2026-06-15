"use client";

import { Icon } from "@gravity-ui/uikit";
import {
  Magnifier,
  ChartBar,
  Factory,
  BookmarkFill,
  LocationArrowFill,
  FileText,
  ArrowsRotateLeft,
  ChartLineArrowUp,
} from "@gravity-ui/icons";

const features = [
  {
    icon: Magnifier,
    title: "Smart Search",
    description: "Find your ideal jobs with advanced filters.",
  },
  {
    icon: ChartBar,
    title: "Salary Insights",
    description: "Get real salary data to negotiate confidently.",
  },
  {
    icon: Factory,
    title: "Top Companies",
    description: "Apply to vetted companies that are hiring.",
  },
  {
    icon: BookmarkFill,
    title: "Saved Jobs",
    description: "Manage jobs & favorites on your dashboard.",
  },
  {
    icon: LocationArrowFill,
    title: "One-Click Apply",
    description: "Simplify your job applications for an easier process.",
  },
  {
    icon: FileText,
    title: "Resume Builder",
    description: "Create professional resumes with modern templates.",
  },
  {
    icon: ArrowsRotateLeft,
    title: "Skill-Based Matching",
    description: "Discover jobs that match your skills and experience.",
  },
  {
    icon: ChartLineArrowUp,
    title: "Career Growth Resources",
    description: "Boost your career with guides, tips & key insights.",
  },
];

function FeatureCard({ feature }) {
  return (
    <div className="flex items-start gap-3 border border-white/6 p-5">
      {/* Icon Box */}
      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/8 bg-white/5">
        <Icon data={feature.icon} size={16} className="text-white/60" />
      </div>

      {/* Text */}
      <div>
        <h3 className="mb-1 text-[13px] font-semibold text-white">
          {feature.title}
        </h3>
        <p className="text-[11px] leading-relaxed text-white/38">
          {feature.description}
        </p>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section className="bg-[#18181a] px-4 py-16">
      <div className="mx-auto max-w-7xl">

        {/* Eyebrow */}
        <div className="mb-4 flex items-center justify-center gap-3">
          <div className="h-px w-9 bg-violet-500/55" />
          <span className="text-[10px] font-medium uppercase tracking-widest text-violet-500">
            Features Job
          </span>
          <div className="h-px w-9 bg-violet-500/55" />
        </div>

        {/* Heading */}
        <h2 className="mb-12 text-center text-3xl font-bold leading-snug text-white md:text-4xl">
          Everything you need
          <br />
          to succeed
        </h2>

        {/* Features Grid — 4 columns, 2 rows */}
        <div className="mx-auto grid max-w-5xl grid-cols-2 md:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}