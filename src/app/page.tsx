import Image from "next/image";
import { BookOpen, Download, Sparkles, Trophy, WifiOff } from "lucide-react";

import { CompanionShowcase } from "@/components/companion-showcase";

/**
 * Kodumi landing page.
 *
 * The Download button links to the internal `/api/download` route, which
 * redirects server-side to the official release asset. The real APK URL
 * lives only in `src/config/release.ts` (server-only) and never reaches
 * the browser, so it cannot be read or altered from the frontend.
 */

const REPO_URL = "https://github.com/Carl-YingYang/Kodumi";
const RELEASES_URL = `${REPO_URL}/releases`;
const DOWNLOAD_URL = "/api/download";

const STATS = [
  { value: "15", label: "Lessons" },
  { value: "163", label: "Exercises" },
  { value: "12", label: "Exercise types" },
] as const;

const FEATURES = [
  {
    icon: WifiOff,
    title: "100% offline",
    body: "Lessons, art and audio ship inside the APK. No network calls, no accounts, no tracking.",
    bg: "bg-mint",
  },
  {
    icon: Sparkles,
    title: "Pixel-art companions",
    body: "Five original fantasy companions with sprite animations that react to every answer.",
    bg: "bg-lavender",
  },
  {
    icon: Trophy,
    title: "Gamified progress",
    body: "XP, streaks, daily goals, achievements and randomized exams with anti-farming guarantees.",
    bg: "bg-butter",
  },
  {
    icon: BookOpen,
    title: "Multi-course catalog",
    body: "Python Foundations is available today. C#, JavaScript and SQL courses are on the way.",
    bg: "bg-coral",
  },
] as const;

const STEPS = [
  {
    title: "Download the APK",
    body: "Tap the download button to grab the Kodumi installer straight from the official GitHub release.",
  },
  {
    title: "Allow the install",
    body: "Open the downloaded file. If Android asks, allow installs from your browser (unknown sources).",
  },
  {
    title: "Learn offline",
    body: "No sign-up, no internet needed. Open Kodumi and start your first Python lesson.",
  },
] as const;

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b-[2.5px] border-navy bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center px-4 py-3.5 sm:px-6">
          <a
            href="/"
            className="flex items-center gap-3"
            aria-label="Kodumi home"
          >
            <Image
              src="/kodumi/icon.png"
              alt="Kodumi app icon"
              width={42}
              height={42}
              className="rounded-xl border-[2.5px] border-navy"
            />
            <span className="text-xl font-extrabold tracking-tight text-navy">
              Kodumi
            </span>
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6">
        {/* Hero */}
        <section
          className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-16"
          aria-labelledby="hero-heading"
        >
          <div className="min-w-0">
            <h1
              id="hero-heading"
              className="text-4xl font-extrabold leading-[1.15] tracking-tight text-navy sm:text-5xl"
            >
              Learn Python offline —{" "}
              <span className="text-brand">like a game.</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-strong sm:text-lg">
              Kodumi is an offline-first, gamified coding-learning app for
              Android. Practice with original pixel-art companions, randomized
              exams and XP — with no accounts and no network access.
            </p>

            <div className="mt-8">
              <a
                href={DOWNLOAD_URL}
                className="neo-btn neo-btn-primary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-base font-extrabold"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                Download APK
              </a>
            </div>

            <dl className="mt-9 grid max-w-md grid-cols-3 gap-3">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="neo-card rounded-2xl px-2 py-3 text-center"
                >
                  <dd className="text-xl font-extrabold text-navy">
                    {stat.value}
                  </dd>
                  <dt className="mt-0.5 text-[11px] font-bold uppercase tracking-wide text-muted-strong">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="mx-auto w-full min-w-0 max-w-md">
            <CompanionShowcase />
          </div>
        </section>

        {/* Features */}
        <section
          className="py-10 md:py-14"
          aria-labelledby="features-heading"
        >
          <h2
            id="features-heading"
            className="text-2xl font-extrabold text-navy sm:text-3xl"
          >
            What&apos;s inside
          </h2>
          <p className="mt-2 text-sm font-semibold text-muted-strong sm:text-base">
            Everything ships inside the APK — nothing is fetched at runtime.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="neo-card rounded-2xl p-5"
              >
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border-[2px] border-navy ${feature.bg}`}
                >
                  <feature.icon
                    className="h-5 w-5 text-navy"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-navy">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-strong">
                  {feature.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Install steps */}
        <section
          className="py-10 md:py-14"
          aria-labelledby="install-heading"
        >
          <h2
            id="install-heading"
            className="text-2xl font-extrabold text-navy sm:text-3xl"
          >
            Install on Android
          </h2>
          <p className="mt-2 text-sm font-semibold text-muted-strong sm:text-base">
            Three steps and you are in — no account, no internet.
          </p>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="neo-card rounded-2xl p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-[2.5px] border-navy bg-brand font-mono text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3.5 text-base font-extrabold text-navy">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-strong">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Download CTA */}
        <section className="pb-14 md:pb-20" aria-labelledby="cta-heading">
          <div className="neo-card rounded-3xl bg-sky p-8 text-center sm:p-12">
            <h2
              id="cta-heading"
              className="text-2xl font-extrabold text-navy sm:text-3xl"
            >
              Ready to start learning?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-muted-strong sm:text-base">
              Grab the official APK and meet your first companion in minutes.
            </p>
            <div className="mt-7 flex justify-center">
              <a
                href={DOWNLOAD_URL}
                className="neo-btn neo-btn-primary inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-base font-extrabold sm:px-8 sm:py-4 sm:text-lg"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                Download Kodumi — it&apos;s free
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer — sticks to the bottom via mt-auto on the flex column root */}
      <footer className="mt-auto border-t-[2.5px] border-navy bg-white">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <Image
              src="/kodumi/icon.png"
              alt=""
              width={28}
              height={28}
              className="rounded-lg border-2 border-navy"
              aria-hidden="true"
            />
            <span className="text-sm font-bold text-navy">Kodumi</span>
          </div>
          <nav
            className="flex items-center gap-5"
            aria-label="Footer navigation"
          >
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-muted-strong hover:text-brand"
            >
              GitHub
            </a>
            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-muted-strong hover:text-brand"
            >
              Releases
            </a>
            <a
              href={DOWNLOAD_URL}
              className="text-sm font-bold text-muted-strong hover:text-brand"
            >
              Download APK
            </a>
          </nav>
          <p className="font-mono text-xs text-faint">
            Offline-first • No accounts
          </p>
        </div>
      </footer>
    </div>
  );
}
