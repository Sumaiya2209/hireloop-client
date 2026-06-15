"use client";

import { Button } from "@heroui/react";
import { Icon } from "@gravity-ui/uikit";
import BgImage from "@/images/globe.png";
import {
  Magnifier,
  MapPin,
  Briefcase,
  Factory,
  Person,
  Star,
} from "@gravity-ui/icons";
import Image from "next/image";

const stats = [
  { title: "Active Jobs",   value: "50K", icon: Briefcase },
  { title: "Companies",     value: "12K", icon: Factory },
  { title: "Job Seekers",   value: "2M",  icon: Person },
  { title: "Success Rate",  value: "97%", icon: Star },
];

const categories = [
  "Trending Positions",
  "Product Manager",
  "AI Engineering",
  "Design Engineer",
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Globe Image — centered, lower half of screen */}
      <Image
        src={BgImage}
        alt="Globe"
        priority
        className="
          absolute
          left-1/2
          top-[58%]
          max-w-7xl
          -translate-x-1/2
          -translate-y-1/2
          opacity-90
          pointer-events-none
          select-none
        "
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Purple Glow under globe */}
      <div className="absolute left-1/2 top-[60%] h-[500px] max-w-7xl -translate-x-1/2 rounded-full bg-violet-600/20 blur-[160px]" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 pt-20 pb-0">

        {/* Badge */}
        <div className="mb-8 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm text-orange-300 backdrop-blur-xl">
          🔥 <span className="font-bold">50,000+</span> NEW JOBS THIS MONTH
        </div>

        {/* Heading */}
        <h1 className="max-w-3xl text-center text-4xl font-bold leading-tight text-white md:text-6xl">
          Find Your Dream Job Today
        </h1>

        <p className="mt-6 max-w-xl text-center text-sm text-zinc-400 leading-relaxed">
          HireLoop connects top talent with world-class companies.
          Browse thousands of current opportunities and land your next role faster.
        </p>

        {/* Search Box */}
        <div className="mt-10 w-full max-w-3xl">
          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl md:flex-row">

            {/* Job Search */}
            <div className="flex flex-1 items-center px-5">
              <Icon data={Magnifier} size={18} className="mr-3 shrink-0 text-zinc-500" />
              <input
                type="text"
                placeholder="Job title, skill or company"
                className="h-14 w-full bg-transparent text-white placeholder:text-zinc-500 focus:outline-none text-sm"
              />
            </div>

            <div className="hidden w-px bg-white/10 md:block" />

            {/* Location */}
            <div className="flex flex-1 items-center px-5">
              <Icon data={MapPin} size={18} className="mr-3 shrink-0 text-zinc-500" />
              <input
                type="text"
                placeholder="Location or Remote"
                className="h-14 w-full bg-transparent text-white placeholder:text-zinc-500 focus:outline-none text-sm"
              />
            </div>

            {/* Search Button */}
            <Button
              color="primary"
              radius="none"
              className="h-14 px-8 rounded-none font-medium"
            >
              Search
            </Button>
          </div>

          {/* Category Tags */}
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {categories.map((item) => (
              <button
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-300 transition-all hover:bg-white/10"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Globe overlay text */}
      <div className="relative z-10 mt-32 text-center px-4">
        <h2 className="text-2xl font-semibold text-white md:text-3xl">
          Assisting over{" "}
          <span className="text-yellow-400 font-bold">15,000 job seekers</span>
        </h2>
        <p className="mt-1 text-zinc-400 text-sm">find their dream positions.</p>
      </div>

      {/* Stats Cards */}
      <div className="relative z-10 mx-auto mt-16 max-w-7xl px-4 pb-10">
        <div className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl border border-white/10 bg-black/70 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/40"
            >
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                <Icon data={item.icon} size={22} />
              </div>
              <h3 className="text-5xl font-bold text-white">{item.value}</h3>
              <p className="mt-3 text-sm text-zinc-400">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}