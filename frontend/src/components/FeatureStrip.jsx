import { IconCalendar, IconDiamond, IconShield, IconSparkles } from "./Icons"

const ITEMS = [
  {
    Icon: IconDiamond,
    title: "Prémium minőség",
    desc: "Csak a legjobb termékekkel dolgozunk.",
  },
  {
    Icon: IconShield,
    title: "Maximális védelem",
    desc: "Hosszantartó védelem és értékmegőrzés.",
  },
  {
    Icon: IconSparkles,
    title: "Tökéletes részletek",
    desc: "Minden apró részletre odafigyelünk.",
  },
  {
    Icon: IconCalendar,
    title: "Rugalmas időpontok",
    desc: "Időpontfoglalás gyorsan és egyszerűen.",
  },
]

export default function FeatureStrip() {
  return (
    <section className="bg-ink-950">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-8 border-t border-hairline pt-12 pb-20 sm:grid-cols-4 sm:gap-6">
          {ITEMS.map(({ Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-start gap-3">
              <Icon className="h-8 w-8 text-gold-400" />
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-white">{title}</h3>
                <p className="mt-1 text-sm text-slate-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
