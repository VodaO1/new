import Link from "next/link";
import Image from "next/image";

const posts = [
  {
    slug: "rp-001",
    title: "RP-001",
    subtitle: "Мотивация / 5 слайдов",
    cover: "/motivation/rp-001/01.webp",
  },
];

export default function MotivationPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-14">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">Мотивация</h1>
        <p className="mt-2 text-sm text-neutral-400">
          Посты, цитаты и визуальные манифесты RP.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/motivation/${p.slug}`}
            className="group rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:bg-white/10"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
              <Image
                src={p.cover}
                alt={p.title}
                fill
                className="object-cover transition duration-300 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
            <div className="mt-4">
              <div className="text-lg font-semibold tracking-tight">{p.title}</div>
              <div className="mt-1 text-sm text-neutral-400">{p.subtitle}</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
