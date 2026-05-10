import Link from "next/link";

type AuthPageShellProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footerLink: { href: string; label: string; hint: string };
};

export function AuthPageShell({
  title,
  subtitle,
  children,
  footerLink,
}: AuthPageShellProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0C0806] text-[#FAF6F0]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-15%,rgba(234,88,12,0.2),transparent_55%),radial-gradient(ellipse_80%_50%_at_90%_50%,rgba(180,83,9,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,6,0.25)_0%,#0C0806_55%)]" />
        <div className="absolute left-1/2 top-[18%] h-[min(85vw,480px)] w-[min(85vw,480px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.2)_0%,transparent_65%)] blur-3xl" />
      </div>

      <header className="border-b border-amber-900/25 bg-[#0C0806]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="text-sm font-semibold tracking-wide text-amber-100/90 transition hover:text-amber-50"
          >
            ← Smart Temple CMS
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="font-display text-center text-3xl font-semibold tracking-tight text-stone-50">
          <span className="bg-gradient-to-r from-amber-100 via-orange-200 to-yellow-100 bg-clip-text text-transparent">
            {title}
          </span>
        </h1>
        <p className="mt-3 text-center text-sm leading-relaxed text-stone-400">
          {subtitle}
        </p>

        <div className="mt-10">{children}</div>

        <p className="mt-8 text-center text-sm text-stone-500">
          {footerLink.hint}{" "}
          <Link
            href={footerLink.href}
            className="font-semibold text-amber-200/90 underline-offset-4 hover:text-amber-100 hover:underline"
          >
            {footerLink.label}
          </Link>
        </p>
      </main>
    </div>
  );
}
