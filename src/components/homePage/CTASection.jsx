"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import Image from "next/image";
import background from "@/images/cta-bg.png";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-black">

      {/* ── DOME ── */}
      <div
        className="
          absolute -bottom-10 left-1/2 -translate-x-1/2
          w-full h-[500px]
          rounded-[50%_50%_0_0_/_100%_100%_0_0]
          overflow-hidden
        "
        style={{
          background:
            "radial-gradient(ellipse at 50% 85%, #4c1d95 0%, #3b0f8c 25%, #1e0a5e 55%, #06030f 85%)",
        }}
      >
        {/* Top purple glow */}
        <div
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-80 h-44 rounded-full blur-3xl"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(120,80,255,0.4) 0%, transparent 70%)" }}
        />
        <Image
          src={background}
          alt="Background"
          className="absolute inset-0 object-cover"
        />

        {/* ── BOTTOM fade — dome into black ── */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "300px",
          background: "linear-gradient(to top, #000 30%, transparent)",
        }}
      />
      
        {/* ── LEFT + RIGHT fade — edges into black ── */}
      <div
        className="absolute inset-y-0 left-0"
        style={{
          width: "120px",
          background: "linear-gradient(to right, #000, transparent)",
        }}
      />
      <div
        className="absolute inset-y-0 right-0"
        style={{
          width: "120px",
          background: "linear-gradient(to left, #000, transparent)",
        }}/>
      </div>

      {/* Black bands to clip dome cleanly */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-black" />
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-black" />

      {/* ── CONTENT ── */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center md:py-32">

        <h2 className="max-w-xl text-4xl font-bold leading-tight text-white md:text-5xl">
          Your next role is
          <br />
          already looking for you
        </h2>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
          Build a profile in three minutes. The matches start arriving tomorrow morning.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <Button
            as={Link}
            href="/register"
            radius="full"
            className="bg-white px-7 text-sm font-semibold text-black hover:bg-zinc-100"
          >
            Create a free account
          </Button>

          <Button
            as={Link}
            href="/pricing"
            radius="full"
            variant="bordered"
            className="border-white/22 px-7 text-sm font-medium text-white hover:bg-white/8"
          >
            View pricing
          </Button>
        </div>
      </div>
    </section>
  );
}