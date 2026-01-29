import Image from "next/image";
import Link from "next/link";

export default function TrainingPage() {
  return (
    <main className="container py-12">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Тренировки</h1>
        <p className="mt-3 text-zinc-300">
          Здесь будем собирать разминки, тренировочные блоки, гидрацию и другие гайды.
        </p>
      </div>

      <section className="mt-10">
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/training/sprint-warmup"
            className="group rounded-2xl border border-zinc-800 bg-zinc-950/40 p-6 transition hover:border-zinc-700"
          >
          <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-black/20">
            <div className="relative aspect-[16/9]">
              <Image
                src="/training/sprint-warmup/01.webp"
                alt="Разминка перед спринтом"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 100vw, 520px"
                priority
              />
            </div>
          </div>
            <div className="text-xs uppercase tracking-widest text-zinc-400">Разминка</div>
            <h2 className="mt-2 text-2xl font-semibold">Перед спринтом</h2>
            <p className="mt-2 text-sm text-zinc-300">
              Пошаговая разминка: аэробная активация → динамика → техника → субмакс ускорения.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white">
              Открыть <span aria-hidden>→</span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
