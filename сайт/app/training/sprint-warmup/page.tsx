import Image from "next/image";

const images = [
  { src: "/training/sprint-warmup/01.webp", alt: "Разминка перед спринтом — постер 1" },
  { src: "/training/sprint-warmup/02.webp", alt: "Разминка перед спринтом — постер 2" },
  { src: "/training/sprint-warmup/03.webp", alt: "Разминка перед спринтом — постер 3" },
  { src: "/training/sprint-warmup/04.webp", alt: "Разминка перед спринтом — постер 4" },
  { src: "/training/sprint-warmup/05.webp", alt: "Разминка перед спринтом — постер 5" },
  { src: "/training/sprint-warmup/06.webp", alt: "Разминка перед спринтом — постер 6" },
];

export default function SprintWarmupPage() {
  return (
    <main className="container py-12">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Разминка перед спринтом</h1>
        <p className="mt-3 text-zinc-300">
          Набор карточек-разделов. Дальше сюда будем добавлять новые разминки и связанные гайды.
        </p>
      </div>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        {images.map((img) => (
          <div
            key={img.src}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-black/30">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={img.src.endsWith("01.webp")}
              />
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
