import Link from "next/link";
import Image from "next/image";

export function ProductCard(props: {
  title: string;
  subtitle: string;
  price: string;
  href: string;
  badge?: string;
  imageSrc?: string;
  imageAlt?: string;
}) {
  return (
    <div className="card p-6">
      {/* Обложки/постеры должны быть видны полностью (без кропа). */}
      {props.imageSrc ? (
        <div className="relative mb-4 h-72 w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/40">
          <Image
            src={props.imageSrc}
            alt={props.imageAlt ?? props.title}
            fill
            className="object-contain p-2"
          />
        </div>
      ) : null}
{props.badge ? <div className="badge">{props.badge}</div> : null}
      <h3 className="mt-3 text-lg font-semibold">{props.title}</h3>
      <p className="mt-2 text-sm text-zinc-400">{props.subtitle}</p>
      <div className="mt-5 flex items-end justify-between gap-4">
        <div className="text-xl font-semibold">{props.price}</div>
        <Link href={props.href} className="btn-secondary no-underline">Подробнее</Link>
      </div>
    </div>
  );
}
