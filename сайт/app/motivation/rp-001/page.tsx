"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const slides = [
  "/motivation/rp-001/01.webp",
  "/motivation/rp-001/02.webp",
  "/motivation/rp-001/03.webp",
  "/motivation/rp-001/04.webp",
  "/motivation/rp-001/05.webp",
];

export default function MotivationRP001Page() {
  const [index, setIndex] = useState(0);

  const total = slides.length;
  const canPrev = index > 0;
  const canNext = index < total - 1;

  const meta = useMemo(
    () => ({ title: "RP-001", subtitle: `Слайд ${index + 1} из ${total}` }),
    [index, total]
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-sm text-neutral-400">
            <Link href="/motivation" className="hover:text-white">
              Мотивация
            </Link>
            <span className="mx-2 text-neutral-600">/</span>
            <span className="text-neutral-300">{meta.title}</span>
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">{meta.title}</h1>
          <p className="mt-2 text-sm text-neutral-400">{meta.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => canPrev && setIndex((v) => Math.max(0, v - 1))}
            disabled={!canPrev}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Назад
          </button>
          <button
            type="button"
            onClick={() => canNext && setIndex((v) => Math.min(total - 1, v + 1))}
            disabled={!canNext}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Вперёд
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-3xl">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
          <Image
            src={slides[index]}
            alt={`RP-001 — слайд ${index + 1}`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>

        <div className="mt-5 grid grid-cols-5 gap-3">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              className={`relative aspect-[3/4] overflow-hidden rounded-xl border bg-white/5 transition hover:bg-white/10 ${
                i === index ? "border-white/30" : "border-white/10"
              }`}
              aria-label={`Открыть слайд ${i + 1}`}
            >
              <Image
                src={src}
                alt={`Миниатюра ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 20vw, 140px"
              />
              <div className="absolute inset-0 bg-black/0" />
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
