import { IconArrowRight, IconCalendar, IconMail, IconMapPin, IconPhone } from "./Icons"

export default function Contact() {
  return (
    <section id="kapcsolat" className="bg-ink-950 pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-hairline bg-ink-900">
          <div className="grid lg:grid-cols-5">
            <div className="relative overflow-hidden bg-gradient-gold p-8 text-ink-950 lg:col-span-2 sm:p-10">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-ink-950/60" />
                <span className="text-xs font-semibold tracking-[0.25em]">KAPCSOLAT</span>
              </div>
              <h2 className="font-display text-3xl font-extrabold uppercase leading-tight sm:text-4xl">
                Foglaljon időpontot még ma
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-950/80">
                Vegye fel velünk a kapcsolatot elérhetőségeink bármelyikén, és
                mi segítünk kiválasztani autójának legmegfelelőbb kezelést.
              </p>

              <div className="mt-9 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <IconPhone className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-semibold">+36 30 000 0000</span>
                </div>
                <div className="flex items-center gap-3">
                  <IconMail className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-semibold">info@oscardetail.hu</span>
                </div>
                <div className="flex items-center gap-3">
                  <IconMapPin className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-semibold">Budapest, Magyarország</span>
                </div>
              </div>
            </div>

            <form
              className="grid grid-cols-1 gap-5 p-8 sm:grid-cols-2 sm:p-10 lg:col-span-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <Field label="Név" name="name" placeholder="Teljes név" />
              <Field label="Telefonszám" name="phone" placeholder="+36 30 000 0000" />
              <Field
                label="E-mail cím"
                name="email"
                type="email"
                placeholder="pelda@email.hu"
                full
              />
              <Field
                label="Üzenet"
                name="message"
                as="textarea"
                placeholder="Mesélje el, milyen szolgáltatásra van szüksége..."
                full
              />

              <button
                type="submit"
                className="mt-1 inline-flex w-fit items-center gap-2 rounded-lg bg-gradient-gold px-6 py-3.5 text-sm font-bold text-ink-950 transition-transform hover:-translate-y-0.5 sm:col-span-2"
              >
                <IconCalendar className="h-4 w-4" />
                Időpontfoglalás küldése
                <IconArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = "text", placeholder, as, full }) {
  const Tag = as || "input"
  return (
    <label className={`flex flex-col gap-2 ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <Tag
        name={name}
        type={as ? undefined : type}
        placeholder={placeholder}
        rows={as === "textarea" ? 4 : undefined}
        className="rounded-lg border border-hairline bg-ink-950 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-gold-500/60"
      />
    </label>
  )
}
