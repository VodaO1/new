import Link from "next/link";

type Article = { title: string; desc: string; href: string; tag?: string };

export function ArticleCarousel(props: { title?: string; articles: Article[]; moreHref: string }) {
  return (
    <div className="card p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold">{props.title ?? "Статьи"}</div>
          <p className="mt-1 text-sm text-zinc-400">
            Подборка материалов из базы знаний VK.
          </p>
        </div>
        <Link href={props.moreHref} className="btn-secondary no-underline" target="_blank" rel="noreferrer">
          Все статьи
        </Link>
      </div>

      <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
        {props.articles.map((a) => (
          <Link key={a.href} href={a.href} target="_blank" rel="noreferrer" className="no-underline">
            <div className="min-w-[280px] max-w-[340px] rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5 hover:bg-zinc-900/50 transition">
              {a.tag ? <div className="badge">{a.tag}</div> : null}
              <div className="mt-3 text-base font-semibold">{a.title}</div>
              <p className="mt-2 text-sm text-zinc-400">{a.desc}</p>
              <div className="mt-4 text-sm text-zinc-200">Открыть →</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
