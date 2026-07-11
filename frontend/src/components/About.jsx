import headlight from "../assets/services/headlight-polish.png"
import { IconShieldCheck, IconStar, IconTrophy } from "./Icons"

const STATS = [
  { Icon: IconTrophy, value: "100%", label: "Elégedett ügyfelek" },
  { Icon: IconStar, value: "Prémium", label: "Termékek" },
  { Icon: IconShieldCheck, value: "Hosszantartó", label: "Védelem" },
]

export default function About() {
  return (
    <section id="rolunk" className="bg-ink-950 pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 overflow-hidden rounded-2xl border border-hairline bg-ink-900 lg:grid-cols-2 lg:gap-0">
          <img
            src={headlight}
            alt="Fényszóró polírozás közelről"
            className="h-72 w-full object-cover lg:h-full"
          />

          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-gold-500" />
              <span className="text-xs font-semibold tracking-[0.25em] text-gold-400">RÓLUNK</span>
            </div>

            <h2 className="font-display text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl">
              Szenvedély és profizmus
            </h2>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-400">
              Az OsCar Detail autókozmetikánál célunk, hogy autója mindig a
              legjobb formáját hozza. Legyen szó külső-belső tisztításról,
              polírozásról vagy kerámia bevonatról, nálunk prémium minőségű
              szolgáltatást kap.
            </p>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-hairline pt-7">
              {STATS.map(({ Icon, value, label }) => (
                <div key={label} className="flex flex-col gap-2">
                  <Icon className="h-6 w-6 text-gold-400" />
                  <div className="text-sm font-bold text-white sm:text-base">{value}</div>
                  <div className="text-xs text-slate-500 sm:text-sm">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
