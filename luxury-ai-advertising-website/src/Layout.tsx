import { useEffect, useState } from "react";
import { EMAIL, INSTAGRAM, PHONE, PHONE_RAW, UPDATED, WHATSAPP } from "./data";
import { Logo, ThemeToggle } from "./ui";

const links = [
  { l: "Home", h: "#/" },
  { l: "Work", h: "#/s/work" },
  { l: "Services", h: "#/s/services" },
  { l: "Brands", h: "#/s/brands" },
  { l: "About", h: "#/about" },
  { l: "Contact", h: "#/s/contact" },
];

export function Nav({ theme, setTheme }: { theme: "dark" | "light"; setTheme: (t: "dark" | "light") => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-6">
        <a href="#/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo />
          <span className="font-script text-4xl leading-none">Zevant Solution</span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((x) => (
            <a
              key={x.l}
              href={x.h}
              className="relative font-wide text-xs font-bold uppercase tracking-[0.18em] after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {x.l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-fg px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-bg transition hover:scale-105 sm:block"
          >
            Hire us
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-fg transition-all ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1/2 h-0.5 w-5 bg-fg transition-all ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-fg transition-all ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="fadein flex flex-col border-t border-line px-6 pb-6 lg:hidden">
          {links.map((x) => (
            <a
              key={x.l}
              href={x.h}
              onClick={() => setOpen(false)}
              className="border-b border-line py-4 font-display text-2xl font-bold"
            >
              {x.l}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line pb-10 pt-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-14 w-14" />
              <span className="font-script text-5xl leading-none">Zevant Solution</span>
            </div>
            <p className="mt-6 font-slogan text-sm font-bold uppercase leading-relaxed tracking-[0.16em]">
              We don&rsquo;t make ads. <span className="text-gold">We make desire.</span>
            </p>
          </div>
          <div>
            <p className="mb-4 font-wide text-xs font-bold uppercase tracking-[0.25em] text-gold">Explore</p>
            <ul className="space-y-3 font-semibold">
              {links.map((x) => (
                <li key={x.l}>
                  <a href={x.h} className="hover:text-gold">{x.l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 font-wide text-xs font-bold uppercase tracking-[0.25em] text-gold">Legal</p>
            <ul className="space-y-3 font-semibold">
              <li><a href="#/privacy" className="hover:text-gold">Privacy Policy</a></li>
              <li><a href="#/terms" className="hover:text-gold">Terms &amp; Conditions</a></li>
              <li><a href="#/cookies" className="hover:text-gold">Cookie Policy</a></li>
              <li><a href="#/about" className="hover:text-gold">About Us</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 font-wide text-xs font-bold uppercase tracking-[0.25em] text-gold">Say hello</p>
            <ul className="space-y-3 font-semibold">
              <li><a href={`tel:+${PHONE_RAW}`} className="hover:text-gold">{PHONE}</a></li>
              <li><a href={WHATSAPP} target="_blank" rel="noreferrer" className="hover:text-gold">WhatsApp us</a></li>
              <li><a href={INSTAGRAM} target="_blank" rel="noreferrer" className="hover:text-gold">Instagram</a></li>
              <li><a href={`mailto:${EMAIL}`} className="break-all hover:text-gold">{EMAIL}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-line pt-6 text-sm font-semibold text-mute md:flex-row">
          <p>© 2026 Zevant Solution. All rights reserved.</p>
          <p>Policies last updated {UPDATED} · Crispy we make your brand.</p>
        </div>
      </div>
    </footer>
  );
}
