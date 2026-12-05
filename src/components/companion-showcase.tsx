"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Companion showcase — mirrors the app's AnimatedSprite behavior:
 * 4-frame sprite stepping at 6fps, gentle float loop, and a cute
 * happy reaction (squish + pixel-particle burst) on tap.
 * Only one companion is visible at a time; the card is swipeable
 * (scroll-snap) with arrows and dot indicators.
 */

const FPS = 6;
const FRAME_COUNT = 4;
const REACTION_MS = 1400;

const COMPANIONS = [
  {
    id: "nimbus",
    name: "Nimbus",
    role: "Lesson buddy",
    blurb:
      "Friendly, curious and a little goofy. Floats beside you and cheers you on through every lesson.",
    accentBg: "bg-sky",
  },
  {
    id: "mochi",
    name: "Mochi",
    role: "Achievement keeper",
    blurb:
      "Playful, proud and affectionate. Adores shiny things and pops up whenever you earn achievements.",
    accentBg: "bg-butter",
  },
  {
    id: "moss",
    name: "Moss",
    role: "Streak gardener",
    blurb:
      "Calm, helpful and patient. Grows a little taller every day you keep your learning streak alive.",
    accentBg: "bg-mint",
  },
  {
    id: "ember",
    name: "Ember",
    role: "Challenge rival",
    blurb:
      "Energetic, mischievous and competitive — but always on your side when lessons get tough.",
    accentBg: "bg-coral",
  },
  {
    id: "orbit",
    name: "Orbit",
    role: "Celebration captain",
    blurb:
      "Curious, dreamy and thrilled by every discovery. Celebrates the biggest milestones of your journey.",
    accentBg: "bg-lavender",
  },
] as const;

const PARTICLE_COLORS = [
  "#FFE9B5",
  "#FFE0DC",
  "#E5DCFF",
  "#DDF2D5",
  "#E7F0FF",
];

function framesFor(id: string, state: "idle" | "happy") {
  return Array.from(
    { length: FRAME_COUNT },
    (_, n) => `/kodumi/companions/${id}/${state}_f${n}.png`,
  );
}

interface Particle {
  key: string;
  dx: string;
  dy: string;
  rotation: string;
  size: number;
  color: string;
}

function makeParticles(seed: number): Particle[] {
  return Array.from({ length: 10 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.5;
    const distance = 56 + Math.random() * 30;
    return {
      key: `${seed}-${i}`,
      dx: `${Math.round(Math.cos(angle) * distance)}px`,
      dy: `${Math.round(Math.sin(angle) * distance)}px`,
      rotation: `${Math.round(Math.random() * 160 - 80)}deg`,
      size: 8 + Math.round(Math.random() * 6),
      color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
    };
  });
}

function SpritePlayer({
  id,
  name,
  accentBg,
}: {
  id: string;
  name: string;
  accentBg: string;
}) {
  const [state, setState] = useState<"idle" | "happy">("idle");
  const [frame, setFrame] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const spriteRef = useRef<HTMLDivElement>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Frame stepping — same 6fps cadence as the app's AnimatedSprite.
  // One interval for the component's lifetime; idle and happy both use
  // the same 4-frame cycle, so the index never needs resetting.
  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((current) => (current + 1) % FRAME_COUNT);
    }, Math.max(90, Math.round(1000 / FPS)));
    return () => clearInterval(timer);
  }, []);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    [],
  );

  const react = useCallback(() => {
    setState("happy");
    spriteRef.current?.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(0.88)", offset: 0.3 },
        { transform: "scale(1.12)", offset: 0.68 },
        { transform: "scale(1)" },
      ],
      { duration: 480, easing: "ease-out" },
    );
    setParticles(makeParticles(Date.now()));
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      setState("idle");
      setParticles([]);
    }, REACTION_MS);
  }, []);

  return (
    <button
      type="button"
      onClick={react}
      aria-label={`Say hi to ${name}`}
      className="relative block cursor-pointer select-none rounded-full focus-visible:outline-[2.5px] focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      <div
        className={`kodumi-float flex h-60 w-60 items-center justify-center rounded-full border-[2.5px] border-navy ${accentBg}`}
        style={{ boxShadow: "4px 4px 0 0 #cfdcf5" }}
      >
        <div ref={spriteRef} className="relative h-[192px] w-[192px]">
          {framesFor(id, state).map((src, index) => (
            <Image
              key={src}
              src={src}
              alt=""
              aria-hidden="true"
              unoptimized
              draggable={false}
              width={192}
              height={192}
              className="pointer-events-none absolute inset-0 h-full w-full [image-rendering:pixelated]"
              style={{ opacity: frame === index ? 1 : 0 }}
            />
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 overflow-visible">
        {particles.map((particle) => (
          <span
            key={particle.key}
            className="kodumi-particle border-2 border-navy"
            style={
              {
                width: particle.size,
                height: particle.size,
                background: particle.color,
                "--dx": particle.dx,
                "--dy": particle.dy,
                "--pr": particle.rotation,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </button>
  );
}

export function CompanionShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  }, []);

  const goTo = useCallback((target: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
  }, []);

  return (
    <div
      className="neo-card overflow-hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label="Kodumi companions"
    >
      <div className="flex items-center justify-between border-b-[2.5px] border-navy bg-lavender px-4 py-3 sm:px-5">
        <p className="text-sm font-extrabold text-navy">
          Meet your companions
        </p>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => goTo(Math.max(0, index - 1))}
            disabled={index === 0}
            aria-label="Previous companion"
            className="neo-btn grid h-8 w-8 place-items-center rounded-full bg-white text-navy disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(Math.min(COMPANIONS.length - 1, index + 1))}
            disabled={index === COMPANIONS.length - 1}
            aria-label="Next companion"
            className="neo-btn grid h-8 w-8 place-items-center rounded-full bg-white text-navy disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
      >
        {COMPANIONS.map((companion, i) => (
          <div
            key={companion.id}
            className="flex w-full shrink-0 snap-center flex-col items-center px-5 pb-5 pt-6 text-center"
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <SpritePlayer
              id={companion.id}
              name={companion.name}
              accentBg={companion.accentBg}
            />
            <h3 className="mt-4 text-lg font-extrabold text-navy">
              {companion.name}
            </h3>
            <p className="text-xs font-bold uppercase tracking-wide text-muted-strong">
              {companion.role}
            </p>
            <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-muted-strong sm:max-w-[34ch]">
              {companion.blurb}
            </p>
            <p className="mt-2.5 font-mono text-xs text-faint">
              tap {companion.name.toLowerCase()} to say hi
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 border-t-[2.5px] border-navy bg-white px-5 py-3">
        {COMPANIONS.map((companion, i) => (
          <button
            key={companion.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show ${companion.name}`}
            aria-current={i === index}
            className={`h-3 rounded-full border-2 border-navy transition-all duration-200 ${
              i === index ? "w-6 bg-brand" : "w-3 bg-white hover:bg-sky"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
