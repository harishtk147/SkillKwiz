"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3">
      <nav aria-label="Main navigation" className="mx-auto mt-0 flex min-h-[76px] max-w-5xl items-center justify-between rounded-b-3xl bg-[#335f92] px-4 text-white shadow-lg md:px-8">
        <Link href="/" aria-label="SkillKwiz home" className="relative z-20 flex shrink-0 items-center rounded bg-white px-2 py-1">
          <Image src="/images/skillkwiz-logo.svg" alt="SkillKwiz — How much do you know?" width={200} height={50} priority className="h-[42px] w-[168px] object-contain md:h-[50px] md:w-[200px]" />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`rounded px-3 py-3 text-sm font-medium transition-colors lg:px-4 lg:text-base ${pathname === href ? "text-yellow-300" : "text-white hover:text-yellow-200"}`}>
              {label}
            </Link>
          ))}
          <Link href="/services" className="ml-2 rounded-full bg-[#f6c648] px-4 py-2 text-sm font-semibold text-[#173d69] transition hover:bg-yellow-300">Sign Up</Link>
        </div>

        <button type="button" className="relative z-20 rounded p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {isMenuOpen && (
          <div className="absolute left-3 right-3 top-0 flex flex-col items-stretch rounded-b-3xl bg-[#335f92] px-5 pb-5 pt-20 shadow-lg md:hidden">
            {links.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setIsMenuOpen(false)} className={`rounded px-4 py-3 text-center text-lg ${pathname === href ? "font-semibold text-yellow-300" : "text-white hover:bg-white/10"}`}>
                {label}
              </Link>
            ))}
            <Link href="/services" onClick={() => setIsMenuOpen(false)} className="mt-2 rounded-full bg-[#f6c648] px-4 py-3 text-center font-semibold text-[#173d69]">Sign Up</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
