import heroCar from "../assets/hero-car.png"
import bodyPolish from "../assets/services/body-polish.png"
import interiorCleaning from "../assets/services/interior-cleaning.png"
import leatherCare from "../assets/services/leather-care.png"
import wheelCleaning from "../assets/services/wheel-cleaning.png"
import glassPlasticCare from "../assets/services/glass-plastic-care.png"
import ceramicCoating from "../assets/services/ceramic-coating.png"

const IMAGES = [
  { src: heroCar, span: "sm:col-span-2 sm:row-span-2", alt: "Frissen kezelt fekete BMW" },
  { src: bodyPolish, span: "", alt: "Karosszéria polírozás munka közben" },
  { src: interiorCleaning, span: "", alt: "Belső tér, kormány és műszerfal" },
  { src: leatherCare, span: "", alt: "Bőr üléshuzat közelről" },
  { src: wheelCleaning, span: "", alt: "Felni tisztítás közelről" },
  { src: ceramicCoating, span: "sm:col-span-2", alt: "Kerámia bevonattal kezelt karosszéria" },
  { src: glassPlasticCare, span: "", alt: "Vízcseppek a kezelt felületen" },
]

export default function Gallery() {
  return (
    <section id="referenciak" className="bg-ink-950 pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold-500" />
            <span className="text-xs font-semibold tracking-[0.25em] text-gold-400">
              REFERENCIÁK
            </span>
            <span className="h-px w-8 bg-gold-500" />
          </div>
          <h2 className="font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
            Munkáink
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Egy ízelítő az elvégzett munkáinkból – hamarosan friss előtte-utána
            fotókkal bővítjük ezt a galériát.
          </p>
        </div>

        <div className="grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-4">
          {IMAGES.map((img) => (
            <div
              key={img.src}
              className={`overflow-hidden rounded-xl border border-hairline ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
