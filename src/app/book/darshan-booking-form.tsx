"use client";
import QRCode from "react-qr-code";
import { AuthNav } from "@/components/auth/auth-nav";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useMemo, useState } from "react";


const TEMPLES = ["Somnath", "Dwarka", "Ambaji", "Pavagadh"] as const;
type Temple = (typeof TEMPLES)[number];

const TIME_SLOTS = [
  "06:00 – 08:00",
  "08:00 – 10:00",
  "10:00 – 12:00",
  "12:00 – 14:00",
  "14:00 – 16:00",
  "16:00 – 18:00",
  "18:00 – 20:00",
] as const;

const BASE_WAIT_BY_TEMPLE: Record<Temple, string> = {
  Somnath: "45–60 min",
  Dwarka: "20–35 min",
  Ambaji: "75–95 min",
  Pavagadh: "5–15 min",
};

const glassCard =
  "rounded-3xl border border-amber-500/15 bg-gradient-to-br from-amber-950/25 via-stone-950/40 to-black/50 shadow-[0_8px_40px_-12px_rgba(234,88,12,0.18)] backdrop-blur-xl";

const glassInner =
  "rounded-2xl border border-amber-500/10 bg-black/25 backdrop-blur-sm";

function estimateWaitMinutes(temple: Temple, slot: string, devotees: number) {
  const base =
    temple === "Pavagadh"
      ? 12
      : temple === "Dwarka"
        ? 28
        : temple === "Somnath"
          ? 52
          : 85;
  const slotBusy =
    slot.includes("08:00") || slot.includes("10:00") || slot.includes("18:00")
      ? 1.15
      : slot.includes("06:00")
        ? 0.92
        : 1;
  const group = 1 + Math.max(0, devotees - 1) * 0.08;
  return Math.round(base * slotBusy * group);
}

function formatWaitRange(mins: number) {
  const low = Math.max(5, mins - 8);
  const high = mins + 12;
  return `${low}–${high} min`;
}

function makeBookingId() {
  const part = () => Math.random().toString(36).slice(2, 6).toUpperCase();
  return `DAR-${part()}-${part()}`;
}

function PseudoQR({ seed }: { seed: string }) {
  const pattern = useMemo(() => {
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    const cells: boolean[] = [];
    for (let i = 0; i < 196; i++) {
      h = (h * 1664525 + 1013904223) >>> 0;
      cells.push((h & 1) === 1);
    }
    return cells;
  }, [seed]);

  return (
    <div
      className="grid gap-px rounded-xl border border-amber-500/20 bg-amber-950/40 p-2 [grid-template-columns:repeat(14,minmax(0,1fr))]"
      aria-hidden="true"
    >
      {pattern.map((on, i) => (
        <div
          key={i}
          className={`aspect-square rounded-[1px] ${
            on ? "bg-stone-100" : "bg-stone-900/80"
          }`}
        />
      ))}
    </div>
  );
}

export function DarshanBookingForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [temple, setTemple] = useState<Temple>("Somnath");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState<string>(TIME_SLOTS[2]);
  const [devotees, setDevotees] = useState(1);

  const [showConfirm, setShowConfirm] = useState(false);
  const [booked, setBooked] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [issuedPass, setIssuedPass] = useState<{
    bookingId: string;
    fullName: string;
    email: string;
    mobile: string;
    temple: Temple;
    date: string;
    slot: string;
    devotees: number;
    liveEstimate: string;
  } | null>(null);

  const liveEstimate = useMemo(() => {
    if (!temple) return BASE_WAIT_BY_TEMPLE.Somnath;
    const m = estimateWaitMinutes(temple, slot, devotees);
    return formatWaitRange(m);
  }, [temple, slot, devotees]);

  const minDate = useMemo(() => {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  }, []);

  function openConfirm(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !mobile.trim() || !date) return;
    setSubmitError(null);
    setShowConfirm(true);
  }

  async function confirmBooking() {
    setSubmitting(true);
    setSubmitError(null);

    try {
      const supabase = createClient();

      const payload = {
        full_name: fullName.trim(),
        email: email.trim(),
        mobile: mobile.trim(),
        temple_name: temple,
        booking_date: date,
        time_slot: slot,
        devotees,
      };

      const { data, error } = await supabase
        .from("bookings")
        .insert(payload)
        .select("id")
        .single();

      if (error) throw error;

      const newId =
        typeof data?.id === "string" || typeof data?.id === "number"
          ? `DAR-${String(data.id)}`
          : makeBookingId();

      const pass = {
        bookingId: newId,
        fullName: payload.full_name,
        email: payload.email,
        mobile: payload.mobile,
        temple: payload.temple_name as Temple,
        date: payload.booking_date,
        slot: payload.time_slot,
        devotees: payload.devotees,
        liveEstimate,
      };

      setBookingId(newId);
      setIssuedPass(pass);
      setBooked(true);
      setShowConfirm(false);

      setToast("Booking confirmed. Your digital pass is ready.");
      window.setTimeout(() => setToast(null), 3500);

      // Reset form inputs for the next booking (pass stays visible).
      setFullName("");
      setEmail("");
      setMobile("");
      setTemple("Somnath");
      setDate("");
      setSlot(TIME_SLOTS[2]);
      setDevotees(1);
    } catch (e) {
      const msg =
        e && typeof e === "object" && "message" in e
          ? String((e as { message?: unknown }).message)
          : "Could not complete booking. Please try again.";
      setSubmitError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  function resetBooking() {
    setBooked(false);
    setBookingId("");
    setIssuedPass(null);
  }

  return (
    <>
      {toast ? (
        <div className="fixed right-4 top-4 z-[60] w-[min(92vw,420px)]">
          <div className="rounded-2xl border border-amber-500/20 bg-black/60 px-4 py-3 text-sm text-amber-100 shadow-[0_12px_50px_-18px_rgba(234,88,12,0.35)] backdrop-blur-xl">
            <p className="font-semibold">Success</p>
            <p className="mt-0.5 text-stone-300">{toast}</p>
          </div>
        </div>
      ) : null}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(234,88,12,0.18),transparent_55%),radial-gradient(ellipse_90%_60%_at_80%_40%,rgba(180,83,9,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,6,0.2)_0%,#0C0806_100%)]" />
        <div className="absolute left-1/2 top-[12%] h-[min(80vw,560px)] w-[min(80vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.22)_0%,transparent_65%)] blur-3xl" />
      </div>

      <header className="sticky top-0 z-20 border-b border-amber-900/25 bg-[#0C0806]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 text-left"
          >
            <div className="relative grid h-10 w-10 place-items-center rounded-xl border border-amber-500/25 bg-gradient-to-br from-orange-600/25 via-amber-700/15 to-stone-900/60 shadow-[0_0_24px_-6px_rgba(251,146,60,0.45)] transition duration-300 group-hover:border-amber-400/40">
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
              <p className="text-xs text-amber-200/60">Darshan booking</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-stone-400 md:flex">
            <Link href="/" className="transition duration-300 hover:text-amber-100">
              Home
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
          </nav>
          <div className="flex items-center gap-2">
            <AuthNav />
            <Link
              href="/#live"
              className="relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-orange-600 to-amber-600 px-3 py-2 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(251,191,36,0.35),0_12px_40px_-8px_rgba(234,88,12,0.65)] transition duration-300 hover:shadow-[0_0_0_1px_rgba(253,230,138,0.45),0_16px_48px_-8px_rgba(251,146,60,0.75)]"
            >
              Live Crowd
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-200/55">
            Darshan reservation
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
            <span className="text-stone-50">Book your </span>
            <span className="bg-gradient-to-r from-amber-100 via-orange-200 to-yellow-100 bg-clip-text text-transparent">
              sacred visit
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-400 sm:text-base">
            Choose your temple, date, and time. You will receive an on-screen
            pass with an estimated queue window—please arrive on time and follow
            on-site instructions.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className={`${glassCard} p-6 sm:p-8`}>
              <h2 className="font-display text-lg font-semibold text-amber-50">
                Booking details
              </h2>
              <p className="mt-1 text-sm text-stone-400">
                All fields are required for confirmation.
              </p>

              <form onSubmit={openConfirm} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
                  >
                    Full name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    autoComplete="name"
                    className="mt-2 w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-3 text-stone-100 outline-none ring-amber-400/0 transition placeholder:text-stone-600 focus:border-amber-400/40 focus:ring-2 focus:ring-amber-500/30"
                    placeholder="As per government ID"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoComplete="email"
                      className="mt-2 w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-3 text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-amber-400/40 focus:ring-2 focus:ring-amber-500/30"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mobile"
                      className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
                    >
                      Mobile number
                    </label>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      required
                      autoComplete="tel"
                      minLength={10}
                      className="mt-2 w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-3 text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-amber-400/40 focus:ring-2 focus:ring-amber-500/30"
                      placeholder="10-digit mobile"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="temple"
                    className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
                  >
                    Select temple
                  </label>
                  <select
                    id="temple"
                    name="temple"
                    value={temple}
                    onChange={(e) => setTemple(e.target.value as Temple)}
                    className="mt-2 w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-3 text-stone-100 outline-none transition focus:border-amber-400/40 focus:ring-2 focus:ring-amber-500/30"
                  >
                    {TEMPLES.map((t) => (
                      <option key={t} value={t} className="bg-stone-950">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="date"
                      className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
                    >
                      Select date
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={date}
                      min={minDate}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="mt-2 w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-3 text-stone-100 outline-none transition focus:border-amber-400/40 focus:ring-2 focus:ring-amber-500/30 [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="slot"
                      className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
                    >
                      Time slot
                    </label>
                    <select
                      id="slot"
                      name="slot"
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-3 text-stone-100 outline-none transition focus:border-amber-400/40 focus:ring-2 focus:ring-amber-500/30"
                    >
                      {TIME_SLOTS.map((s) => (
                        <option key={s} value={s} className="bg-stone-950">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="devotees"
                    className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
                  >
                    Number of devotees
                  </label>
                  <input
                    id="devotees"
                    name="devotees"
                    type="number"
                    min={1}
                    max={20}
                    value={devotees}
                    onChange={(e) =>
                      setDevotees(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="mt-2 w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-3 text-stone-100 outline-none transition focus:border-amber-400/40 focus:ring-2 focus:ring-amber-500/30"
                  />
                </div>

                <button
                  type="submit"
                  className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(251,191,36,0.4),0_16px_48px_-10px_rgba(234,88,12,0.7)] transition duration-300 hover:shadow-[0_0_0_1px_rgba(254,243,199,0.55),0_20px_56px_-12px_rgba(251,146,60,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 sm:w-auto"
                >
                  <span className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-[100%]" />
                  <span className="relative">
                    {submitting ? "Submitting…" : "Review & confirm"}
                  </span>
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className={`${glassCard} p-6`}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-200/55">
                Estimated waiting time
              </h3>
              <p className="font-display mt-3 text-3xl font-semibold text-amber-50">
                {liveEstimate}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">
                Based on <span className="text-amber-200/80">{temple}</span>,
                selected slot, and group size. Actual queue time may vary with
                live crowd conditions.
              </p>
              <p className="mt-4 text-xs text-stone-500">
                Typical range at this temple:{" "}
                <span className="text-stone-400">
                  {BASE_WAIT_BY_TEMPLE[temple]}
                </span>
              </p>
            </div>

            {!booked ? (
              <div className={`${glassInner} p-6`}>
                <p className="text-sm font-semibold text-amber-50">
                  Digital darshan pass
                </p>
                <p className="mt-2 text-sm text-stone-400">
                  After confirmation, your booking reference and a QR-style pass
                  will appear here for entry staff.
                </p>
              </div>
            ) : (
              <div
                className={`${glassCard} overflow-hidden border-amber-400/25 p-6 shadow-[0_0_48px_-12px_rgba(251,146,60,0.35)]`}
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-200/55">
                      Booking confirmed
                    </p>
                    <p className="font-display mt-1 text-xl font-semibold text-stone-50">
                      {issuedPass?.temple ?? temple}
                    </p>
                    <p className="mt-2 text-sm text-stone-400">
                      {issuedPass?.fullName ?? fullName.trim()}
                    </p>
                    <p className="mt-3 font-mono text-sm text-amber-200/90">
                      {issuedPass?.bookingId ?? bookingId}
                    </p>
                    <dl className="mt-4 space-y-2 text-sm text-stone-400">
                      <div className="flex justify-between gap-4">
                        <dt>Date</dt>
                        <dd className="text-right text-stone-200">
                          {issuedPass?.date ?? date}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Slot</dt>
                        <dd className="text-right text-stone-200">
                          {issuedPass?.slot ?? slot}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Devotees</dt>
                        <dd className="text-right text-stone-200">
                          {issuedPass?.devotees ?? devotees}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Est. wait</dt>
                        <dd className="text-right text-amber-100">
                          {issuedPass?.liveEstimate ?? liveEstimate}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-6 rounded-2xl border border-orange-500/20 bg-orange-950/20 p-5">
  <h3 className="text-lg font-bold text-orange-300">
    Smart Queue System
  </h3>

  <div className="mt-4 space-y-3 text-sm">
    <div className="flex justify-between">
      <span className="text-stone-400">
        🎫 Virtual Token
      </span>

      <span className="font-bold text-orange-200">
        #A{Math.floor(Math.random() * 900 + 100)}
      </span>
    </div>

    <div className="flex justify-between">
      <span className="text-stone-400">
        👥 People Ahead
      </span>

      <span className="font-bold text-orange-200">
        {Math.floor(Math.random() * 60) + 20}
      </span>
    </div>

    <div className="flex justify-between">
      <span className="text-stone-400">
        ⏱ Average Time Per Person
      </span>

      <span className="font-bold text-orange-200">
        2 min
      </span>
    </div>

    <div className="flex justify-between border-t border-orange-500/10 pt-3">
      <span className="text-stone-300">
        Estimated Wait Time
      </span>

      <span className="font-bold text-orange-300">
        {Math.floor(Math.random() * 120) + 40} min
      </span>
    </div>

    <div className="mt-4 rounded-xl border border-orange-400/20 bg-orange-500/10 p-4 text-center">
      <p className="text-sm text-orange-100">
        Your Estimated Darshan Time
      </p>

      <p className="mt-2 text-2xl font-bold text-orange-300">
        1 hr 40 min
      </p>
    </div>
  </div>
</div>
                    <button
                      type="button"
                      onClick={resetBooking}
                      className="mt-6 text-sm font-semibold text-amber-200/80 underline-offset-4 transition hover:text-amber-100 hover:underline"
                    >
                      New booking
                    </button>
                  </div>
                  <div className="mx-auto w-full max-w-[200px] shrink-0 sm:mx-0">
                  <div className="rounded-xl bg-white p-3">
  <QRCode
    value={issuedPass?.bookingId ?? bookingId}
    size={160}
  />
</div>
                    <p className="mt-2 text-center text-[10px] uppercase tracking-widest text-stone-500">
                      Present at gate
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {showConfirm ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
        >
          <div
            className={`${glassCard} max-h-[90vh] w-full max-w-md overflow-y-auto border-amber-400/25 p-6 shadow-[0_0_60px_-12px_rgba(251,146,60,0.4)]`}
          >
            <h2
              id="confirm-title"
              className="font-display text-xl font-semibold text-stone-50"
            >
              Confirm your booking
            </h2>
            <p className="mt-2 text-sm text-stone-400">
              Please verify details before your digital pass is issued.
            </p>
            <ul className="mt-5 space-y-3 rounded-2xl border border-amber-500/15 bg-black/30 p-4 text-sm">
              <li className="flex justify-between gap-3">
                <span className="text-stone-500">Name</span>
                <span className="text-right text-stone-200">{fullName}</span>
              </li>
              <li className="flex justify-between gap-3">
                <span className="text-stone-500">Email</span>
                <span className="max-w-[55%] truncate text-right text-stone-200">
                  {email}
                </span>
              </li>
              <li className="flex justify-between gap-3">
                <span className="text-stone-500">Mobile</span>
                <span className="text-right text-stone-200">{mobile}</span>
              </li>
              <li className="flex justify-between gap-3">
                <span className="text-stone-500">Temple</span>
                <span className="text-right text-amber-100">{temple}</span>
              </li>
              <li className="flex justify-between gap-3">
                <span className="text-stone-500">Date / slot</span>
                <span className="text-right text-stone-200">
                  {date} · {slot}
                </span>
              </li>
              <li className="flex justify-between gap-3">
                <span className="text-stone-500">Devotees</span>
                <span className="text-right text-stone-200">{devotees}</span>
              </li>
              <li className="flex justify-between gap-3 border-t border-amber-500/10 pt-3">
                <span className="text-stone-500">Est. wait</span>
                <span className="text-right font-medium text-amber-100">
                  {liveEstimate}
                </span>
              </li>
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
              <button
                type="button"
                onClick={confirmBooking}
                disabled={submitting}
                className="relative inline-flex flex-1 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(251,191,36,0.35),0_12px_40px_-8px_rgba(234,88,12,0.65)] transition duration-300 hover:shadow-[0_0_0_1px_rgba(253,230,138,0.45),0_16px_48px_-8px_rgba(251,146,60,0.75)]"
              >
                {submitting ? "Booking…" : "Confirm booking"}
              </button>
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                disabled={submitting}
                className="flex-1 rounded-xl border border-amber-500/25 bg-black/25 px-4 py-3 text-sm font-semibold text-amber-50 transition duration-300 hover:border-amber-400/45 hover:bg-amber-950/25"
              >
                Edit details
              </button>
            </div>

            {submitError ? (
              <p
                className="mt-4 rounded-xl border border-red-500/30 bg-red-950/40 px-4 py-3 text-sm text-red-100"
                role="alert"
              >
                {submitError}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
