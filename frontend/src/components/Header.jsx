import { useEffect, useState } from "react"
import logo from "../assets/logo.png"
import { IconCalendar, IconClose, IconMenu } from "./Icons"

const NAV_LINKS = [
  { href: "#fooldal", label: "Főoldal" },
  { href: "#szolgaltatasok", label: "Szolgáltatások" },
  { href: "#rolunk", label: "Rólunk" },
  { href: "#araink", label: "Áraink" },
  { href: "#referenciak", label: "Referenciák" },
  { href: "#kapcsolat", label: "Kapcsolat" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("#fooldal")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink-950/90 backdrop-blur-md border-b border-hairline" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <a href="#fooldal" className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="OsCar Detail" className="h-20 w-auto" />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-medium tracking-wide transition-colors ${
                active === link.href ? "text-gold-400" : "text-slate-300 hover:text-white"
              }`}
            >
              {link.label}
              {active === link.href && (
                <span className="absolute -bottom-1.5 left-0 h-px w-full bg-gold-400" />
              )}
            </a>
          ))}
        </nav>

        <a
          href="#kapcsolat"
          className="hidden lg:inline-flex items-center gap-2 rounded-full border border-gold-500/60 px-5 py-2.5 text-sm font-semibold text-gold-300 transition-colors hover:bg-gold-500/10"
        >
          <IconCalendar className="h-4 w-4" />
          Időpontfoglalás
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-slate-200"
          aria-label="Menü megnyitása"
        >
          {open ? <IconClose className="h-7 w-7" /> : <IconMenu className="h-7 w-7" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-hairline bg-ink-950/98 backdrop-blur-md px-5 pb-6 pt-2">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-base font-medium ${
                  active === link.href ? "bg-ink-800 text-gold-400" : "text-slate-300"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kapcsolat"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-gold-500/60 px-5 py-3 text-sm font-semibold text-gold-300"
            >
              <IconCalendar className="h-4 w-4" />
              Időpontfoglalás
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
