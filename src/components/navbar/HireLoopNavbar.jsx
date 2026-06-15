"use client";

import Link from "next/link";
import Logo from "@/images/logo.png";
import { Button } from "@heroui/react";
import { useState } from "react";
import { Icon } from "@gravity-ui/uikit";
import { Bars, Xmark } from "@gravity-ui/icons";
import Image from "next/image";

const navLinks = [
  { name: "Browse Jobs", href: "/jobs" },
  { name: "Companies", href: "/companies" },
  { name: "Pricing", href: "/pricing" },
];

export default function HireLoopNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="z-50 px-4 py-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex h-16 bg-black items-center justify-between rounded-2xl border border-white/10 px-6 backdrop-blur-xl">

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image src={Logo} alt="HireLoop Logo" className="h-8 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/login"
              className="text-sm font-medium text-violet-400 hover:text-violet-300"
            >
              Sign In
            </Link>
            <Button
              as={Link}
              href="/register"
              radius="lg"
              color="primary"
              className="px-6"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white"
          >
            <Icon data={isOpen ? Xmark : Bars} size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="mt-3 rounded-2xl border border-white/10 bg-neutral-950 p-5 lg:hidden">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-zinc-300 text-sm"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-white/10" />
              <Link href="/login" className="text-violet-400 text-sm">
                Sign In
              </Link>
              <Button as={Link} href="/register" color="primary" className="w-full">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}