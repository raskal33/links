"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { E11venLogo } from "@/components/e11ven-logo";
import {
  ArrowUpRightIcon,
  ChartIcon,
  GlobeIcon,
  TelegramIcon,
  UserIcon,
  XIcon,
} from "@/components/icons";

const ease = [0.22, 1, 0.36, 1] as const;

const LINKS = [
  {
    id: "website",
    href: "https://e11ven.run",
    label: "Play E11VEN",
    hint: "e11ven.run",
    primary: true,
    icon: GlobeIcon,
  },
  {
    id: "dex",
    href: "https://dexscreener.com/solana/45oSwkPyV9WS5WCfP2yrPB6DPbc4BsfRZa1nCR2dpump",
    label: "Dexscreener",
    hint: "Trade on Solana",
    primary: false,
    icon: ChartIcon,
  },
  {
    id: "twitter",
    href: "https://x.com/e11ven_run",
    label: "X / Twitter",
    hint: "@e11ven_run",
    primary: false,
    icon: XIcon,
  },
  {
    id: "telegram",
    href: "https://t.me/e11ven_run",
    label: "Telegram",
    hint: "E11VEN Chat",
    primary: false,
    icon: TelegramIcon,
  },
  {
    id: "founder",
    href: "https://x.com/0xRaskal",
    label: "Founder",
    hint: "@0xRaskal",
    primary: false,
    icon: UserIcon,
  },
] as const;

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 pitch-grid opacity-40" />
        <div className="animate-glow absolute -left-1/4 top-[-10%] h-[55vh] w-[70vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(173,255,47,0.14),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-[-15%] right-[-20%] h-[50vh] w-[60vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(173,255,47,0.06),transparent_60%)] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ADFF2F]/40 to-transparent" />
      </div>

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-lg flex-col px-5 pb-10 pt-8 sm:px-6 sm:pt-12">
        {/* Mini hero */}
        <section className="relative overflow-hidden border border-white/[0.12] bg-black/60">
          <div className="absolute inset-0" aria-hidden>
            <Image
              src="/images/join-stadium.webp"
              alt=""
              fill
              priority
              className="object-cover object-[50%_35%] opacity-45"
              sizes="(max-width: 512px) 100vw, 512px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/35" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(173,255,47,0.12),transparent_55%)]" />
          </div>

          <div className="relative px-5 pb-7 pt-6 sm:px-7 sm:pb-8 sm:pt-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease }}
            >
              <p className="font-body text-[10px] font-semibold uppercase tracking-[0.28em] text-[#ADFF2F]">
                [ Football isn&apos;t watched. It&apos;s conquered. ]
              </p>

              <div className="mt-5">
                <E11venLogo className="text-[2.75rem] leading-none sm:text-[3.25rem]" />
              </div>

              <div className="mt-3 h-[2px] w-14 bg-[#ADFF2F]" aria-hidden />

              <h1 className="mt-5 font-display text-4xl leading-[0.92] tracking-[0.02em] text-white sm:text-5xl">
                Draft. Manage.
                <br />
                <span className="text-[#ADFF2F]">Conquer.</span>
              </h1>

              <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-white/55 sm:text-[15px]">
                World Cup 2026 all-time simulator — 6,000+ legends, 200 credits,
                on-chain XI glory.
              </p>

              <p className="mt-5 font-body text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ADFF2F]/70">
                Daily tournaments · Settled on Solana
              </p>
            </motion.div>
          </div>

          {/* Sweep line accent */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden" aria-hidden>
            <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#ADFF2F] to-transparent opacity-70 [animation:sweep_3.8s_ease-in-out_infinite]" />
          </div>
        </section>

        {/* Links */}
        <nav className="mt-6 flex flex-col gap-3" aria-label="E11VEN links">
          {LINKS.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 + index * 0.07, ease }}
                className={
                  link.primary
                    ? "group relative flex items-center gap-4 border border-[#ADFF2F] bg-[#ADFF2F] px-4 py-4 text-black transition-all hover:bg-[#ADFF2F]/90 hover:shadow-[0_0_28px_rgba(173,255,47,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ADFF2F] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:px-5"
                    : "group relative flex items-center gap-4 border border-white/15 bg-white/[0.02] px-4 py-4 text-white transition-all hover:border-[#ADFF2F]/55 hover:bg-[#ADFF2F]/[0.04] hover:shadow-[0_0_20px_rgba(173,255,47,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ADFF2F]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:px-5"
                }
              >
                <span
                  className={
                    link.primary
                      ? "flex h-11 w-11 shrink-0 items-center justify-center border border-black/15 bg-black/10"
                      : "flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-black text-white/70 transition-colors group-hover:border-[#ADFF2F]/50 group-hover:text-[#ADFF2F]"
                  }
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={
                      link.primary
                        ? "block font-body text-sm font-bold uppercase tracking-[0.16em]"
                        : "block font-body text-sm font-bold uppercase tracking-[0.16em] text-white"
                    }
                  >
                    {link.label}
                  </span>
                  <span
                    className={
                      link.primary
                        ? "mt-0.5 block font-body text-xs text-black/55"
                        : "mt-0.5 block font-body text-xs text-white/40 transition-colors group-hover:text-white/55"
                    }
                  >
                    {link.hint}
                  </span>
                </span>

                <ArrowUpRightIcon
                  className={
                    link.primary
                      ? "h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      : "h-4 w-4 shrink-0 text-white/35 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ADFF2F]"
                  }
                />
              </motion.a>
            );
          })}
        </nav>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-auto pt-10 text-center"
        >
          <p className="font-body text-[10px] font-semibold uppercase tracking-[0.28em] text-white/30">
            E11VEN · World Cup 2026
          </p>
        </motion.footer>
      </main>
    </div>
  );
}
