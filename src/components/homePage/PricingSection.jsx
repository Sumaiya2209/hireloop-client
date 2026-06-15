"use client";

import { useState } from "react";
import { Icon } from "@gravity-ui/uikit";
import { CrownDiamond, ChartBar, Thunderbolt, Plus, ArrowRight } from "@gravity-ui/icons";

const plans = [
  {
    key: "starter",
    name: "Starter",
    icon: CrownDiamond,
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
    monthly: 0,
    yearly: 0,
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
  },
  {
    key: "growth",
    name: "Growth",
    icon: ChartBar,
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
    monthly: 17,
    yearly: 13,
    featured: true,
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
  },
  {
    key: "premium",
    name: "Premium",
    icon: Thunderbolt,
    iconBg: "bg-yellow-500/10",
    iconColor: "text-yellow-400",
    monthly: 99,
    yearly: 74,
    features: [
      "Everything in Pro",
      "Multi-profile career portfolios",
      "Shared talent rooms",
      "Recruiter view (read-only)",
    ],
  },
];

function PlanCard({ plan, billing }) {
  const price = billing === "monthly" ? plan.monthly : plan.yearly;

  return (
    <div
      className={`flex flex-col gap-4 rounded-2xl border p-5 transition-all duration-200
        ${plan.featured
          ? "border-white/14 bg-[#161618]"
          : "border-white/8 bg-[#111113]"
        }`}
    >
      {/* Top row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${plan.iconBg} ${plan.iconColor}`}>
            <Icon data={plan.icon} size={18} />
          </div>
          <span className="text-[17px] font-bold text-white">{plan.name}</span>
        </div>
        <div className="text-right">
          <span className="text-[22px] font-extrabold text-white">
            ${price}
          </span>
          <span className="ml-1 text-[11px] text-white/35">/month</span>
        </div>
      </div>

      {/* Features */}
      <div>
        <p className="mb-2 text-xs font-semibold text-white/50">
          Start building your insights hub:
        </p>
        <ul className="flex flex-col gap-2">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-xs text-white/60">
              <Icon data={Plus} size={13} className="mt-0.5 shrink-0 text-white/40" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/7" />

      {/* CTA */}
      <button className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/6 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-white/10">
        Choose This Plan
        <Icon data={ArrowRight} size={16} className="text-white/50" />
      </button>
    </div>
  );
}

export default function PricingSection() {
  const [billing, setBilling] = useState("monthly");

  return (
    <section className="bg-[#0a0a0b] px-4 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Eyebrow */}
        <div className="mb-4 flex items-center justify-center gap-3">
          <div className="h-px w-9 bg-violet-500/55" />
          <span className="text-[10px] font-medium uppercase tracking-widest text-violet-500">
            Pricing
          </span>
          <div className="h-px w-9 bg-violet-500/55" />
        </div>

        {/* Heading */}
        <h2 className="mb-7 text-center text-4xl font-bold leading-snug text-white md:text-5xl">
          Pay for the leverage,
          <br />
          not the listings
        </h2>

        {/* Billing Toggle */}
        <div className="mb-12 flex items-center justify-center gap-1">
          <button
            onClick={() => setBilling("monthly")}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition-all
              ${billing === "monthly"
                ? "border-white bg-white text-black"
                : "border-white/12 bg-transparent text-white/45 hover:text-white/70"
              }`}
          >
            Monthly
          </button>
          <div className="flex items-center">
            <button
              onClick={() => setBilling("yearly")}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all
                ${billing === "yearly"
                  ? "border-white bg-white text-black"
                  : "border-white/12 bg-transparent text-white/45 hover:text-white/70"
                }`}
            >
              Yearly
            </button>
            <span className="ml-2 rounded-full bg-gradient-to-r from-purple-500 to-violet-700 px-2.5 py-1 text-[11px] font-semibold text-white">
              25%
            </span>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.key} plan={plan} billing={billing} />
          ))}
        </div>
      </div>
    </section>
  );
}