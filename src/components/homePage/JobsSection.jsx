"use client";

import { Button } from "@heroui/react";
import { Icon } from "@gravity-ui/uikit";
import {
  LocationArrow,
  BriefcaseBusiness,
  CurrencyDollar,
  ArrowRight,
} from "@gravity-ui/icons";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives.",
    location: "New York, USA",
    type: "Hybrid",
    salary: "$35–$40/hour",
  },
  {
    id: 2,
    title: "Backend Engineer",
    description:
      "Build scalable APIs and microservices that power millions of users worldwide.",
    location: "San Francisco, USA",
    type: "Remote",
    salary: "$45–$60/hour",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    description:
      "Craft intuitive interfaces and design systems that delight users every single day.",
    location: "Austin, USA",
    type: "Hybrid",
    salary: "$38–$50/hour",
  },
  {
    id: 4,
    title: "Product Manager",
    description:
      "Drive product vision and collaborate cross-functionally to launch impactful features.",
    location: "New York, USA",
    type: "On-site",
    salary: "$55–$75/hour",
  },
  {
    id: 5,
    title: "DevOps Engineer",
    description:
      "Maintain CI/CD pipelines and ensure 99.9% uptime across cloud infrastructure.",
    location: "Remote, USA",
    type: "Remote",
    salary: "$50–$65/hour",
  },
  {
    id: 6,
    title: "Data Scientist",
    description:
      "Analyze large datasets and build ML models that inform key business decisions.",
    location: "Boston, USA",
    type: "Hybrid",
    salary: "$60–$80/hour",
  },
];

// dot color per work type
const typeDot = {
  Remote: "bg-green-500",
  Hybrid: "bg-blue-500",
  "On-site": "bg-violet-400",
};

function JobCard({ job }) {
  return (
    <div className="group flex flex-col gap-4 rounded-2xl border border-white/8 bg-[#141414] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-violet-500/40">

      {/* Title */}
      <h3 className="text-lg font-bold text-white">{job.title}</h3>

      {/* Description */}
      <p className="flex-1 text-xs leading-relaxed text-white/45">
        {job.description}
      </p>

      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/55">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
          {job.location}
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/55">
          <span className={`h-1.5 w-1.5 rounded-full ${typeDot[job.type] ?? "bg-violet-400"}`} />
          {job.type}
        </span>
      </div>

      {/* Salary */}
      <p className="text-xs text-white/55">
        <span className="mr-1 text-violet-400">$</span>
        {job.salary}
      </p>

      {/* Divider */}
      <div className="h-px bg-white/6" />

      {/* Apply */}
      <button className="flex w-fit items-center gap-1.5 text-xs font-semibold text-violet-400 transition-all hover:gap-3">
        Apply Now
        <Icon data={ArrowRight} size={14} />
      </button>
    </div>
  );
}

export default function JobsSection() {
  return (
    <section className="bg-[#0a0a0a] px-4 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Eyebrow */}
        <div className="mb-5 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-violet-500/50" />
          <span className="text-[11px] font-medium uppercase tracking-widest text-violet-500">
            Smart Job Discovery
          </span>
          <div className="h-px w-10 bg-violet-500/50" />
        </div>

        {/* Heading */}
        <h2 className="mb-12 text-center text-3xl font-bold leading-snug text-white md:text-4xl">
          The roles you'd never
          <br />
          find by searching
        </h2>

        {/* Cards Grid — looped from jobs array */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mx-auto  max-w-7xl">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 flex justify-center">
          <Button
            radius="full"
            className="bg-white px-8 text-sm font-semibold text-black hover:bg-zinc-100"
          >
            View all jobs open
          </Button>
        </div>
      </div>
    </section>
  );
}