import exteriorWash from "../assets/services/exterior-wash.png"
import bodyPolish from "../assets/services/body-polish.png"
import ceramicCoating from "../assets/services/ceramic-coating.png"
import interiorCleaning from "../assets/services/interior-cleaning.png"
import leatherCare from "../assets/services/leather-care.png"
import headlightPolish from "../assets/services/headlight-polish.png"
import wheelCleaning from "../assets/services/wheel-cleaning.png"
import glassPlasticCare from "../assets/services/glass-plastic-care.png"
import {
  IconArrowRight,
  IconCalendar,
  IconCar,
  IconDroplet,
  IconLamp,
  IconPolish,
  IconSeat,
  IconShieldCheck,
  IconSparkles,
  IconWheel,
} from "./Icons"

const SERVICES = [
  {
    image: exteriorWash,
    Icon: IconCar,
    title: "Külső mosás",
    desc: "Kíméletes, alapos kézi mosás prémium samponokkal a ragyogó tisztaságért.",
  },
  {
    image: bodyPolish,
    Icon: IconPolish,
    title: "Karosszéria polírozás",
    desc: "Hibák eltávolítása, fényezés feljavítása és mély fény visszaállítása professzionálisan.",
  },
  {
    image: ceramicCoating,
    Icon: IconShieldCheck,
    title: "Kerámia bevonat",
    desc: "Tartós védelem és lenyűgöző fény. Víz- és szennyeződéslepergető hatás.",
  },
  {
    image: interiorCleaning,
    Icon: IconSparkles,
    title: "Belső tisztítás",
    desc: "Alapos porszívózás és belső felületek tisztítása a friss és higiénikus utastérért.",
  },
  {
    image: leatherCare,
    Icon: IconSeat,
    title: "Bőrápolás",
    desc: "Bőrfelületek tisztítása, ápolása és táplálása a hosszú élettartamért.",
  },
  {
    image: headlightPolish,
    Icon: IconLamp,
    title: "Lámpa polírozás",
    desc: "Elsárgult, matt lámpák felújítása a jobb fényerő és esztétika érdekében.",
  },
  {
    image: wheelCleaning,
    Icon: IconWheel,
    title: "Felni tisztítás",
    desc: "Makacs szennyeződések eltávolítása, felnik ragyogó tisztán tartása.",
  },
  {
    image: glassPlasticCare,
    Icon: IconDroplet,
    title: "Üveg- és műanyag ápolás",
    desc: "Üvegfelületek tisztítása és műanyag elemek ápolása, UV-védelemmel.",
  },
]

export default function Services() {
  return (
    <section id="szolgaltatasok" className="bg-ink-950 pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold-500" />
            <span className="text-xs font-semibold tracking-[0.25em] text-gold-400">
              SZOLGÁLTATÁSAINK
            </span>
            <span className="h-px w-8 bg-gold-500" />
          </div>
          <h2 className="font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
            Miben segíthetünk?
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ image, Icon, title, desc }) => (
            <article
              key={title}
              className="group overflow-hidden rounded-2xl border border-hairline bg-ink-900 transition-colors hover:border-gold-500/40"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <Icon className="h-7 w-7 text-gold-400" />
                <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
                <a
                  href="#kapcsolat"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400"
                >
                  Érdekel
                  <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-hairline bg-ink-900 px-6 py-6 sm:flex-row sm:px-8">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/10 text-gold-400">
              <IconCalendar className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-white">Időpont egyeztetés egyszerűen</h3>
              <p className="text-sm text-slate-400">
                Foglalj időpontot pár kattintással, és mi gondoskodunk a többiről.
              </p>
            </div>
          </div>
          <a
            href="#kapcsolat"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-gold px-6 py-3 text-sm font-bold text-ink-950"
          >
            Időpontfoglalás
            <IconArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
