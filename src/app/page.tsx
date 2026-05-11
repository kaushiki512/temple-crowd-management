import { TempleMap } from "@/components/maps/temple-map";
import { AuthNav } from "@/components/auth/auth-nav";
import Link from "next/link";

type SafetyLevel = "Low" | "Moderate" | "High";
type CrowdStatus = "Low" | "Moderate" | "High" | "Very High";

type TempleCard = {
  name: "Somnath" | "Dwarka" | "Ambaji" | "Pavagadh";
  crowdStatus: CrowdStatus;
  waitTime: string;
  safetyLevel: SafetyLevel;
  trend: "Rising" | "Stable" | "Falling";
};

const temples: TempleCard[] = [
  {
    name: "Somnath",
    crowdStatus: "High",
    waitTime: "45–60 min",
    safetyLevel: "Moderate",
    trend: "Rising",
  },
  {
    name: "Dwarka",
    crowdStatus: "Moderate",
    waitTime: "20–35 min",
    safetyLevel: "Low",
    trend: "Stable",
  },
  {
    name: "Ambaji",
    crowdStatus: "Very High",
    waitTime: "75–95 min",
    safetyLevel: "High",
    trend: "Rising",
  },
  {
    name: "Pavagadh",
    crowdStatus: "Low",
    waitTime: "5–15 min",
    safetyLevel: "Low",
    trend: "Falling",
  },
];

const glassCard =
  "rounded-3xl border border-amber-500/15 bg-gradient-to-br from-amber-950/25 via-stone-950/40 to-black/50 shadow-[0_8px_40px_-12px_rgba(234,88,12,0.18)] backdrop-blur-xl";

const glassCardInner =
  "rounded-2xl border border-amber-500/10 bg-black/25 backdrop-blur-sm";

function pillStyles(kind: "status" | "safety", value: string) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset";

  if (kind === "status") {
    switch (value as CrowdStatus) {
      case "Low":
        return `${base} bg-amber-500/10 text-amber-100 ring-amber-400/25`;
      case "Moderate":
        return `${base} bg-orange-500/12 text-orange-100 ring-orange-400/30`;
      case "High":
        return `${base} bg-orange-600/18 text-orange-50 ring-orange-500/35`;
      case "Very High":
        return `${base} bg-red-950/40 text-red-100 ring-red-500/30`;
      default:
        return `${base} bg-white/5 text-stone-200 ring-white/10`;
    }
  }

  switch (value as SafetyLevel) {
    case "Low":
      return `${base} bg-amber-400/10 text-amber-50 ring-amber-300/25`;
    case "Moderate":
      return `${base} bg-amber-600/12 text-amber-100 ring-amber-500/30`;
    case "High":
      return `${base} bg-orange-900/35 text-orange-100 ring-orange-500/35`;
    default:
      return `${base} bg-white/5 text-stone-200 ring-white/10`;
  }
}

function trendLabel(trend: TempleCard["trend"]) {
  const base = "inline-flex items-center gap-2 text-xs font-medium";
  if (trend === "Rising") return `${base} text-orange-200/95`;
  if (trend === "Falling") return `${base} text-amber-200/90`;
  return `${base} text-stone-400`;
}

function TrendIcon({ trend }: { trend: TempleCard["trend"] }) {
  if (trend === "Rising") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4 text-orange-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 17l7-7 4 4 7-7" />
        <path d="M14 7h7v7" />
      </svg>
    );
  }
  if (trend === "Falling") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4 text-amber-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 7l7 7 4-4 7 7" />
        <path d="M14 17h7v-7" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 text-stone-500"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M4 12h16" />
    </svg>
  );
}

function TempleSilhouette() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 120"
      className="w-full max-w-5xl text-amber-600/25"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="spireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        fill="url(#spireGrad)"
        d="M0 120 L0 95 Q150 88 300 70 Q450 52 600 28 Q750 52 900 70 Q1050 88 1200 95 L1200 120 Z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeOpacity="0.35"
        d="M600 18 L600 95 M480 42 L480 95 M720 42 L720 95 M360 58 L360 95 M840 58 L840 95"
      />
    </svg>
  );
}

function LotusMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 text-amber-300/90"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M12 3c-2 4-6 4-6 8 0 3 2 5 6 7 4-2 6-4 6-7 0-4-4-4-6-8z" />
      <path d="M12 11v7M9 14h6" opacity="0.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0C0806] text-[#FAF6F0]">
      {/* Layered spiritual background + temple aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(234,88,12,0.22),transparent_55%),radial-gradient(ellipse_90%_60%_at_80%_40%,rgba(180,83,9,0.12),transparent_50%),radial-gradient(ellipse_70%_50%_at_10%_60%,rgba(245,158,11,0.08),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,6,0.3)_0%,rgba(12,8,6,0.92)_45%,#0C0806_100%)]" />

        <div className="animate-aura-center absolute left-1/2 top-[8%] h-[min(90vw,720px)] w-[min(90vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.35)_0%,rgba(234,88,12,0.12)_38%,transparent_68%)] blur-3xl" />
        <div className="animate-aura-side absolute -right-[20%] top-[35%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.2)_0%,transparent_65%)] blur-3xl" />
        <div className="animate-aura-side absolute -left-[15%] bottom-[5%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.14)_0%,transparent_62%)] blur-3xl [animation-delay:-4s]" />

        <div className="animate-gold-shimmer absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent, transparent 79px, rgba(251,191,36,0.15) 79px, rgba(251,191,36,0.15) 80px)",
          }}
        />
      </div>

      {/* Emergency banner */}
      <div className="border-b border-amber-900/40 bg-gradient-to-r from-orange-950/80 via-amber-950/50 to-stone-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-start gap-3 px-4 py-3 sm:items-center sm:px-6">
          <div className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-950/50">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 text-amber-200"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
              <path d="M10.3 3.3l-8.6 14.9A2 2 0 0 0 3.4 21h17.2a2 2 0 0 0 1.7-2.8L13.7 3.3a2 2 0 0 0-3.4 0z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold tracking-wide text-amber-50">
              Emergency advisory active
            </p>
            <p className="text-sm leading-relaxed text-stone-300/90">
              Follow on-site guidance and keep emergency lanes clear. Live crowd
              routing is enabled for participating temples.
            </p>
          </div>
          <a
            href="#live"
            className="mt-1 inline-flex shrink-0 items-center gap-2 rounded-lg border border-amber-500/25 bg-amber-950/30 px-3 py-2 text-sm font-semibold text-amber-50 transition duration-300 hover:border-amber-400/40 hover:bg-amber-950/50 sm:mt-0"
          >
            View Live Status
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14" />
              <path d="M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-amber-900/25 bg-[#0C0806]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link href="/" className="group inline-flex items-center gap-3">
            <div className="relative grid h-10 w-10 place-items-center rounded-xl border border-amber-500/25 bg-gradient-to-br from-orange-600/25 via-amber-700/15 to-stone-900/60 shadow-[0_0_24px_-6px_rgba(251,146,60,0.45)] transition duration-300 group-hover:border-amber-400/40 group-hover:shadow-[0_0_32px_-6px_rgba(251,191,36,0.5)]">
              <div className="absolute inset-0 rounded-xl bg-[radial-gradient(80px_80px_at_35%_30%,rgba(253,230,138,0.25),transparent_60%)]" />
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="relative h-5 w-5 text-amber-100"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M4 10l8-6 8 6" />
                <path d="M6 10v10h12V10" />
                <path d="M10 20v-6h4v6" />
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-wide text-stone-100">
                Smart Temple CMS
              </p>
              <p className="text-xs text-amber-200/60">
                Crowd · Safety · Darshan
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-stone-400 md:flex">
            <Link
              href="/#features"
              className="transition duration-300 hover:text-amber-100"
            >
              Features
            </Link>
            <Link
              href="/book"
              className="transition duration-300 hover:text-amber-100"
            >
              Book Darshan
            </Link>
            <Link
              href="/admin"
              className="transition duration-300 hover:text-amber-100"
            >
              Dashboard
            </Link>
            <Link
              href="/#temples"
              className="transition duration-300 hover:text-amber-100"
            >
              Temples
            </Link>
            <Link
              href="/#live"
              className="transition duration-300 hover:text-amber-100"
            >
              Live Stats
            </Link>
            <Link
              href="/#contact"
              className="transition duration-300 hover:text-amber-100"
            >
              Contact
            </Link>
          </nav>

          <div className="flex flex-shrink-0 items-center gap-2">
            <AuthNav />
            <Link
              href="/#temples"
              className="hidden rounded-lg border border-amber-500/20 bg-black/20 px-3 py-2 text-sm font-semibold text-stone-200 transition duration-300 hover:border-amber-400/35 hover:bg-amber-950/20 sm:inline-flex"
            >
              Explore
            </Link>
            <Link
              href="/#live"
              className="relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-orange-600 to-amber-600 px-3 py-2 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(251,191,36,0.35),0_12px_40px_-8px_rgba(234,88,12,0.65)] transition duration-300 hover:shadow-[0_0_0_1px_rgba(253,230,138,0.45),0_16px_48px_-8px_rgba(251,146,60,0.75)]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition duration-500 hover:opacity-100" />
              <span className="relative">Live Crowd</span>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-200/50 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-100" />
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 sm:pb-16 sm:pt-16">
        <div className="pointer-events-none absolute -top-6 left-1/2 -z-10 -translate-x-1/2 opacity-80">
          <TempleSilhouette />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-950/20 px-4 py-2 text-xs font-medium tracking-wide text-amber-100/90 backdrop-blur-sm">
              <LotusMark />
              Live telemetry · predictive queues · dignified flow
            </div>

            <h1 className="font-display mt-6 text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem]">
              <span className="text-stone-50">Smart Temple Crowd </span>
              <span className="bg-gradient-to-r from-amber-100 via-orange-200 to-yellow-100 bg-clip-text text-transparent">
                Management System
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-stone-400 sm:text-lg">
              A refined operations layer for sacred spaces—real-time crowd
              intelligence, calm routing, and safety-first coordination for
              millions of devotees.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/book"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(251,191,36,0.4),0_16px_48px_-10px_rgba(234,88,12,0.7)] transition duration-300 hover:shadow-[0_0_0_1px_rgba(254,243,199,0.55),0_20px_56px_-12px_rgba(251,146,60,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
              >
                <span className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-[100%]" />
                <span className="relative">Book Darshan</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </Link>

              <Link
                href="/#live"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-500/25 bg-black/25 px-6 py-3.5 text-sm font-semibold text-amber-50 backdrop-blur-md transition duration-300 hover:border-amber-400/45 hover:bg-amber-950/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50"
              >
                Live Crowd Status
                <span className="text-amber-500/60">·</span>
                <span className="text-amber-100/90">Now</span>
              </Link>
            </div>

            <div id="features" className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                {
                  title: "Predictive wait times",
                  desc: "Live inflow fused with historical darshan patterns.",
                },
                {
                  title: "Safety-first routing",
                  desc: "Corridors, lanes, and exits stay visible and protected.",
                },
                {
                  title: "Command clarity",
                  desc: "One calm view for volunteers, police, and temple staff.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className={`${glassCard} p-4 transition duration-300 hover:border-amber-400/25 hover:shadow-[0_12px_48px_-12px_rgba(234,88,12,0.22)]`}
                >
                  <p className="text-sm font-semibold text-amber-50/95">
                    {f.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-400">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero side panel */}
          <div className="lg:col-span-5">
            <div
              className={`relative overflow-hidden ${glassCard} p-6 transition duration-300 hover:border-amber-400/28`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(420px_280px_at_20%_15%,rgba(251,191,36,0.12),transparent_55%),radial-gradient(380px_240px_at_85%_75%,rgba(234,88,12,0.1),transparent_55%)]"
              />
              <div className="relative">
                <p className="text-sm font-semibold tracking-wide text-amber-100/90">
                  Live operations snapshot
                </p>
                <p className="mt-1 text-sm leading-relaxed text-stone-400">
                  System-wide movement and capacity at a glance.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {[
                    { k: "Active temples", v: "4", sub: "Gujarat region" },
                    { k: "Avg. wait time", v: "38 min", sub: "last 15 mins" },
                    { k: "Safety index", v: "86/100", sub: "stable" },
                    { k: "Alerts", v: "1", sub: "advisory level" },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className={`${glassCardInner} group p-4 transition duration-300 hover:border-amber-500/25`}
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-200/50">
                        {item.k}
                      </p>
                      <div className="mt-1 flex items-end justify-between gap-3">
                        <p className="font-display text-2xl font-semibold tracking-tight text-stone-50">
                          {item.v}
                        </p>
                        <p className="text-xs text-stone-500">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className={`mt-6 ${glassCardInner} border-orange-500/15 bg-gradient-to-r from-orange-950/35 via-amber-950/25 to-stone-950/30 p-4`}
                >
                  <p className="text-sm font-semibold text-amber-50">
                    Guided flow
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-400">
                    Staggered entry, lane balancing, and proactive alerts when
                    density approaches thresholds.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Temple cards */}
      <section id="temples" className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-200/55">
              Temple live status
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-stone-50 sm:text-3xl">
              Real-time crowd visibility
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-stone-400">
            Footfall, entry scans, and lane density combine into clear wait-time
            and safety signals—readable in seconds on the ground.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {temples.map((t) => (
            <div
              key={t.name}
              className={`group relative overflow-hidden ${glassCard} p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-400/30 hover:shadow-[0_20px_56px_-16px_rgba(234,88,12,0.28)]`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
              >
                <div className="absolute -top-20 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.22)_0%,transparent_70%)] blur-2xl" />
              </div>

              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-semibold text-stone-50">
                      {t.name}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className={pillStyles("status", t.crowdStatus)}>
                        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                        Crowd: {t.crowdStatus}
                      </span>
                      <span className={pillStyles("safety", t.safetyLevel)}>
                        Safety: {t.safetyLevel}
                      </span>
                    </div>
                  </div>
                  <div className={trendLabel(t.trend)}>
                    <TrendIcon trend={t.trend} />
                    {t.trend}
                  </div>
                </div>

                <div
                  className={`mt-5 ${glassCardInner} p-4 transition duration-300 group-hover:border-amber-500/22`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-200/45">
                    Estimated waiting time
                  </p>
                  <p className="font-display mt-1 text-2xl font-semibold tracking-tight text-amber-50">
                    {t.waitTime}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-stone-500">
                  <span>Updated just now</span>
                  <a
                    href="#live"
                    className="font-semibold text-amber-200/80 transition duration-300 hover:text-amber-100"
                  >
                    View details →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live crowd statistics */}
      <section id="live" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className={`overflow-hidden ${glassCard} border-amber-500/18`}>
          <div className="px-6 py-8 sm:px-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-amber-200/55">
                  Live crowd statistics
                </p>
                <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-stone-50 sm:text-3xl">
                  Operational insights in real time
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-stone-400">
                Built for clarity under pressure—signals that read instantly,
                with escalation paths that stay dignified and disciplined.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "People in queue (est.)",
                  value: "4,820",
                  note: "across all active temples",
                },
                {
                  title: "Entry rate",
                  value: "210/min",
                  note: "gates + checkpoints",
                },
                {
                  title: "Max density zone",
                  value: "Ambaji — Gate B",
                  note: "priority monitoring enabled",
                },
                {
                  title: "Response readiness",
                  value: "Green",
                  note: "teams on standby",
                },
              ].map((s) => (
                <div
                  key={s.title}
                  className={`${glassCardInner} p-5 transition duration-300 hover:border-amber-500/28`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-200/45">
                    {s.title}
                  </p>
                  <p className="font-display mt-2 text-2xl font-semibold tracking-tight text-amber-50">
                    {s.value}
                  </p>
                  <p className="mt-1 text-sm text-stone-400">{s.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className={`${glassCardInner} p-6`}>
                  <p className="text-sm font-semibold text-amber-50">
                    Recommended actions
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-400">
                    Automated suggestions from trend, lane capacity, and safety
                    thresholds.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {[
                      {
                        t: "Staggered entry",
                        d: "Timed slots and gentle nudges to smooth peaks.",
                      },
                      {
                        t: "Lane balancing",
                        d: "Redistribute flow across gates without confusion.",
                      },
                      {
                        t: "Volunteer routing",
                        d: "Place teams where density rises fastest.",
                      },
                      {
                        t: "Emergency readiness",
                        d: "Keep corridors sacred, open, and incident-mapped.",
                      },
                    ].map((x) => (
                      <div
                        key={x.t}
                        className={`${glassCardInner} p-4 transition duration-300 hover:border-amber-500/25`}
                      >
                        <p className="text-sm font-semibold text-amber-50/95">
                          {x.t}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-stone-400">
                          {x.d}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className={`flex h-full flex-col ${glassCardInner} p-6`}>
                  <p className="text-sm font-semibold text-amber-50">
                    Emergency escalation
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-400">
                    When density crosses limits, broadcast with calm precision
                    and route pilgrims to safer corridors.
                  </p>

                  <div className="mt-5 space-y-3">
                    {[
                      { k: "Alert level", v: "Advisory" },
                      { k: "Evac lanes", v: "Clear" },
                      { k: "Medical support", v: "Ready" },
                      { k: "Police coordination", v: "Active" },
                    ].map((row) => (
                      <div
                        key={row.k}
                        className="flex items-center justify-between rounded-xl border border-amber-500/10 bg-black/20 px-4 py-3"
                      >
                        <p className="text-sm text-stone-400">{row.k}</p>
                        <p className="text-sm font-semibold text-amber-50">
                          {row.v}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="#"
                      className="inline-flex flex-1 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-950/40 px-4 py-3 text-sm font-semibold text-orange-100 transition duration-300 hover:border-orange-400/50 hover:bg-orange-950/55"
                    >
                      Trigger Alert (Demo)
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex flex-1 items-center justify-center rounded-xl border border-amber-500/25 bg-black/25 px-4 py-3 text-sm font-semibold text-amber-50 backdrop-blur-sm transition duration-300 hover:border-amber-400/40 hover:bg-amber-950/25"
                    >
                      Contact Control Room
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-amber-900/25 bg-black/35 backdrop-blur-sm"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-amber-500/20 bg-amber-950/20">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-amber-200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                >
                  <path d="M4 10l8-6 8 6" />
                  <path d="M6 10v10h12V10" />
                  <path d="M10 20v-6h4v6" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold tracking-wide text-stone-100">
                  Smart Temple Crowd Management System
                </p>
                <p className="text-sm text-amber-200/55">
                  Safer darshan through real-time intelligence.
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-400">
              Built for pilgrims, volunteers, and administrators—reducing
              congestion, elevating safety readiness, and preserving the
              sanctity of the experience.
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "Product",
                  links: ["Live Status", "Darshan Booking", "Safety Alerts"],
                },
                {
                  title: "Platform",
                  links: ["Analytics", "Routing", "Incident Response"],
                },
                {
                  title: "Support",
                  links: ["Contact", "Documentation", "Privacy"],
                },
              ].map((col) => (
                <div key={col.title}>
                  <p className="text-sm font-semibold text-amber-100/90">
                    {col.title}
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-stone-400">
                    {col.links.map((l) => (
                      <li key={l}>
                        <a
                          href="#"
                          className="transition duration-300 hover:text-amber-100"
                        >
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-amber-900/20">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>
              © {new Date().getFullYear()} Smart Temple CMS. All rights
              reserved.
            </p>
            <p className="text-stone-600">
              Demo UI · Data shown is illustrative
            </p>
          </div>
        </div>
      </footer>
      <div className="mx-auto max-w-7xl px-4 py-12">
  <TempleMap />
</div>
    </main>
  );
}
