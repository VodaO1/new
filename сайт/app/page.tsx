import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/section";
import { ProductCard } from "@/components/product-card";
import { ArticleCarousel } from "@/components/article-carousel";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-zinc-900/60">
        <div className="absolute inset-0">
          <Image
            src="/rp-cover.png"
            alt="RP"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-zinc-950/80 to-zinc-950"></div>
        </div>
        <div className="container relative py-16">

          <div className="max-w-3xl">
            <div className="badge">RP • Strength & Conditioning</div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              RP — система развития силы, мощности и кондиций
            </h1>
            <p className="mt-5 text-lg text-zinc-300">
              Всё для людей и их благополучия. Без воды — только научный и проверенный подход.
              Каждая тренировка имеет смысл, цель и обоснование.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book#buy" className="btn-primary no-underline">Купить книгу</Link>
              <Link href="/phases" className="btn-secondary no-underline">Выбрать фазу</Link>
              <Link href="/services" className="btn-secondary no-underline">Услуги</Link>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="card p-6">
              <div className="text-sm font-semibold">Человек важнее показателей</div>
              <p className="mt-2 text-sm text-zinc-400">
                Тренировки должны улучшать жизнь, а не забирать здоровье и время.
              </p>
            </div>
            <div className="card p-6">
              <div className="text-sm font-semibold">Структура вместо хаоса</div>
              <p className="mt-2 text-sm text-zinc-400">
                Последовательные фазы развития: фундамент → сила → мощность → скорость.
              </p>
            </div>
            <div className="card p-6">
              <div className="text-sm font-semibold">Наука + практика</div>
              <p className="mt-2 text-sm text-zinc-400">
                Только то, что подтверждено исследованиями и проверено в реальном спорте.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section
        title="Продукты RP"
        desc="Книга — это полный комплект всех 4 фаз. Фазы также можно приобрести отдельно."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <ProductCard
            badge="Полный комплект"
            title="Книга «Истинный Атлет»"
            subtitle="Фундамент системы RP + все 4 фазы в одном продукте."
            price="от 7 999 ₽"
            href="/book"
            imageSrc="/book-hero.png"
            imageAlt="Книга Истинный Атлет"
          />
          <ProductCard
            title="Фазы (по отдельности)"
            subtitle="Выберите конкретную задачу: база, сила, мощность или скорость."
            price="2 999 ₽ / фаза"
            href="/phases"
            imageSrc="/phase-2.jpg"
            imageAlt="Фазы RP"
          />
          <ProductCard
            title="Персональная работа"
            subtitle="Программа, консультация, тесты и тренировки — чтобы точнее адаптировать систему под вас."
            price="от 1 000 ₽"
            href="/services"
            imageSrc="/rp-logo.png"
            imageAlt="Персональная работа"
          />
        </div>
      </Section>

<Section
  title="Превью"
  desc="Короткий GIF — чтобы почувствовать стиль и подачу (без растягивания на весь экран)."
>
  <div className="card">
    <div className="mx-auto w-full max-w-3xl p-3">
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/40">
        <img
          src="/book-teaser.gif"
          alt="Превью книги"
          className="block w-full h-auto object-contain"
          loading="lazy"
        />
      </div>
    </div>
  </div>
</Section>

<Section
  title="Статьи"
  desc="Свежие разборы из RP (VK)."
>
  <ArticleCarousel
    moreHref="https://vk.com/@rp_strength_conditioning"
    articles={[
      {
        title: "Эксцентрическая сила: управление импульсом",
        desc: "Почему важно не «поглощать», а управлять — и как это влияет на скорость и устойчивость.",
        href: "https://vk.com/@rp_strength_conditioning-ekscentricheskaya-sila-upravlenie-impulsom-a-ne-pogloschenie",
        tag: "Сила",
      },
      {
        title: "Сила • жёсткость • пружинность: мощные икры",
        desc: "Как сделать икры функциональными: перенос на бег, прыжки и смены направления.",
        href: "https://vk.com/@rp_strength_conditioning-sila-zhestkost-pruzhinnost-kak-sdelat-ikry-moschnymi-i-funkc",
        tag: "Скорость",
      },
      {
        title: "Подколенные сухожилия: сила, скорость, функция",
        desc: "Роль «хамов» в ускорениях, стабилизации и профилактике травм.",
        href: "https://vk.com/@rp_strength_conditioning-podkolennye-suhozhiliya-sila-skorost-i-funkciya",
        tag: "Профилактика",
      },
      {
        title: "Цикл PVPD: секрет непрерывного роста",
        desc: "Как строить процесс по этапам и не упираться в потолок.",
        href: "https://vk.com/@rp_strength_conditioning-cikl-pvpd-sekret-nepreryvnogo-rosta-atleta",
        tag: "Метод",
      },
      {
        title: "Бронко или Йо-Йо",
        desc: "Тестирование кондиций: что выбрать и как интерпретировать результат.",
        href: "https://vk.com/@rp_strength_conditioning-bronko-ili-io-io",
        tag: "Тесты",
      },
      {
        title: "Полная тренировочная система для атлетов",
        desc: "Общий взгляд на систему RP: логика, блоки и взаимосвязи.",
        href: "https://vk.com/@rp_strength_conditioning-polnaya-treningovaya-sistema-dlya-atletov",
        tag: "Система",
      },
    ]}
  />
</Section>

<Section
  title="Разделы"
  desc="Практические материалы RP — просто листай."
>
  <div className="grid gap-4 md:grid-cols-3">
    <ProductCard
      title="Тренировки"
      subtitle="Разминки, тренировки, гидрация и другое — по подразделам."
      price="открыть"
      href="/training"
      imageSrc="/training/sprint-warmup/01.webp"
    />
  </div>
</Section>

      <Section
        title="Манифест RP"
        desc="Спокойно. Уверенно. По делу."
      >
        <div className="card p-8">
          <p className="text-lg text-zinc-200">
            RP — это система для людей. Мы верим, что тренировки должны улучшать жизнь,
            а не забирать здоровье и время. Только научный и проверенный подход. Без шума и обещаний «за 30 дней».
            RP — это путь к силе, который можно пройти всю жизнь.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/about" className="btn-secondary no-underline">О RP</Link>
            <Link href="/book#demo" className="btn-secondary no-underline">Смотреть демо</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
