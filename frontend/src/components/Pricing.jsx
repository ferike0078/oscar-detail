import { IconArrowRight, IconCheck } from "./Icons"

const TIERS = [
  {
    name: "Alap",
    desc: "Rendszeres karbantartáshoz.",
    price: "Egyeztetés alapján",
    features: ["Külső kézi mosás", "Felni tisztítás", "Üvegápolás", "Belső porszívózás"],
    highlighted: false,
  },
  {
    name: "Prémium",
    desc: "A legnépszerűbb választás.",
    price: "Egyeztetés alapján",
    features: [
      "Minden az Alap csomagból",
      "Karosszéria polírozás",
      "Belső mélytisztítás",
      "Bőrápolás",
      "Lámpa polírozás",
    ],
    highlighted: true,
  },
  {
    name: "Deluxe",
    desc: "Teljes körű, prémium ápolás.",
    price: "Egyeztetés alapján",
    features: [
      "Minden a Prémium csomagból",
      "Kerámia bevonat",
      "Hosszantartó védelem",
      "Teljes körű részletezés",
      "Prioritásos időpont",
    ],
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section id="araink" className="bg-ink-950 pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold-500" />
            <span className="text-xs font-semibold tracking-[0.25em] text-gold-400">ÁRAINK</span>
            <span className="h-px w-8 bg-gold-500" />
          </div>
          <h2 className="font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
            Csomagjaink
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Minden autó és igény más – pontos árajánlatot személyre szabottan adunk,
            a jármű állapota és a választott szolgáltatás alapján.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-2xl border p-8 ${
                tier.highlighted
                  ? "border-gold-500/60 bg-ink-900 shadow-xl shadow-gold-600/10"
                  : "border-hairline bg-ink-900"
              }`}
            >
              {tier.highlighted && (
                <span className="mb-4 inline-flex w-fit rounded-full bg-gradient-gold px-3 py-1 text-xs font-bold text-ink-950">
                  Legnépszerűbb
                </span>
              )}
              <h3 className="font-display text-xl font-bold uppercase text-white">{tier.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{tier.desc}</p>
              <div className="mt-6 text-2xl font-extrabold text-gold-300">{tier.price}</div>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#kapcsolat"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5 ${
                  tier.highlighted
                    ? "bg-gradient-gold text-ink-950"
                    : "border border-hairline text-white hover:bg-ink-800"
                }`}
              >
                Ajánlatkérés
                <IconArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
