import heroCar from "../assets/hero-car.png"
import { IconArrowRight, IconCalendar } from "./Icons"

export default function Hero() {
  return (
    <section id="fooldal" className="relative overflow-hidden bg-ink-950 pt-32 pb-20 lg:pt-40 lg:pb-24">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[36rem] w-[36rem] rounded-full bg-gold-600/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-gold-500" />
            <span className="text-xs font-semibold tracking-[0.25em] text-gold-400">
              PREMIUM MINŐSÉG
            </span>
          </div>

          <h1 className="font-display text-5xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-6xl">
            <span className="text-white">Autókozmetika</span>
            <br />
            <span className="text-gradient-gold">Felsőfokon</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-slate-400 sm:text-lg">
            Szenvedélyünk az autók tökéletessége.
            <br />
            Prémium ápolás, ragyogó eredmény.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#szolgaltatasok"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-gold px-6 py-3.5 text-sm font-bold text-ink-950 shadow-lg shadow-gold-600/20 transition-transform hover:-translate-y-0.5"
            >
              Szolgáltatásaink
              <IconArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#kapcsolat"
              className="inline-flex items-center gap-2 rounded-lg border border-hairline px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-ink-800"
            >
              Időpontfoglalás
              <IconCalendar className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gold-600/10 blur-3xl" />
          <img
            src={heroCar}
            alt="Frissen kezelt fekete BMW"
            className="relative w-full rounded-2xl border border-hairline object-cover shadow-2xl shadow-black/60"
          />
        </div>
      </div>
    </section>
  )
}
