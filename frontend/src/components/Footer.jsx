import logo from "../assets/logo.png"
import { IconFacebook, IconInstagram, IconMail, IconMapPin, IconPhone } from "./Icons"

const NAV_LINKS = [
  { href: "#fooldal", label: "Főoldal" },
  { href: "#szolgaltatasok", label: "Szolgáltatások" },
  { href: "#rolunk", label: "Rólunk" },
  { href: "#araink", label: "Áraink" },
  { href: "#referenciak", label: "Referenciák" },
  { href: "#kapcsolat", label: "Kapcsolat" },
]

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-ink-900">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src={logo} alt="OsCar Detail" className="h-24 w-auto" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Prémium autókozmetika – szenvedéllyel és odafigyeléssel minden
              részletre.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-slate-400 transition-colors hover:border-gold-500/60 hover:text-gold-400"
              >
                <IconInstagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-slate-400 transition-colors hover:border-gold-500/60 hover:text-gold-400"
              >
                <IconFacebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">Navigáció</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">
              Szolgáltatások
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-slate-400">
              <li>Külső mosás</li>
              <li>Karosszéria polírozás</li>
              <li>Kerámia bevonat</li>
              <li>Belső tisztítás</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">Elérhetőség</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <IconPhone className="h-4 w-4 text-gold-400" />
                +36 30 000 0000
              </li>
              <li className="flex items-center gap-2.5">
                <IconMail className="h-4 w-4 text-gold-400" />
                info@oscardetail.hu
              </li>
              <li className="flex items-center gap-2.5">
                <IconMapPin className="h-4 w-4 text-gold-400" />
                Budapest, Magyarország
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} OsCar Detail. Minden jog fenntartva.</p>
          <p>Készítette: HyperShield Studio</p>
        </div>
      </div>
    </footer>
  )
}
