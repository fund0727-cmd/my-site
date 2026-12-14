import Link from "next/link";

const works = [
  {
    name: "Owl.acc",
    text: "Нягтлан бодох бүртгэл, НӨАТ, цалингийн Excel багц. Тайланг шалгаж, алдааг өөрөө заана.",
    tags: ["Excel", "Татвар", "Цалин"],
  },
  {
    name: "AURA English Atlas",
    text: "Монгол суралцагчид зориулсан англи хэлний платформ. 119 хичээл, ярих лаб, IELTS дадлага.",
    tags: ["Вэб апп", "Боловсрол"],
  },
  {
    name: "Anatomy Atelier",
    text: "Анатомийн атлас, шалгалт, флаш карт бүхий монгол хэлний сургалтын сайт.",
    tags: ["React", "Сургалт"],
  },
];

export default function Works() {
  return (
    <div className="relative flex flex-1 flex-col bg-white dark:bg-black">
      <div className="flex flex-1 flex-col items-center justify-center gap-2">
        <Link
          href="/"
          className="absolute left-4 top-4 text-sm text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
        >
          ← Нүүр
        </Link>
        <h1 className="text-4xl font-bold text-black dark:text-white">
          Ажлууд
        </h1>
        <ul className="mt-8 grid w-full max-w-3xl gap-4 px-4 sm:grid-cols-3">
          {works.map((w) => (
            <li
              key={w.name}
              className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800"
            >
              <h2 className="font-semibold text-black dark:text-white">{w.name}</h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{w.text}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {w.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <footer className="py-4 text-center text-xs text-zinc-400 dark:text-zinc-600">
        © 2026
      </footer>
    </div>
  );
}
