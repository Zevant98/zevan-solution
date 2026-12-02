import { useEffect, useRef, useState, type ReactNode } from "react";
import logoImg from "./assets/logo.png";

export function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return <img src={logoImg} alt="Zevant Solution logo" className={`${className} rounded-lg object-cover`} />;
}

export { logoImg };

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${on ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

export function Tilt({
  children,
  className = "",
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * max * 2}deg) rotateX(${-y * max * 2}deg) translateZ(8px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  };
  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <p className="mb-4 flex items-center gap-3 font-wide text-xs font-bold uppercase tracking-[0.3em] text-gold">
        <span className="h-px w-10 bg-gold" />
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold leading-[1.05] md:text-6xl">{title}</h2>
      {sub && <p className="mt-5 text-lg text-mute md:text-xl">{sub}</p>}
    </Reveal>
  );
}

/* ---------------- Theme toggle (small + silly) ---------------- */
const toLight = ["Ow, my eyes! 😵", "Who turned on the sun?!", "Sunglasses, please 😎", "Morning already?!"];
const toDark = ["Lights out, ninja mode 🥷", "Shhh… the ads are sleeping", "Bat mode: ON 🦇", "Back to the cinema 🍿"];

export function ThemeToggle({ theme, setTheme }: { theme: "dark" | "light"; setTheme: (t: "dark" | "light") => void }) {
  const [msg, setMsg] = useState("");
  const [key, setKey] = useState(0);
  const [wig, setWig] = useState(false);
  const dark = theme === "dark";

  const click = () => {
    const next = dark ? "light" : "dark";
    setTheme(next);
    const pool = next === "light" ? toLight : toDark;
    setMsg(pool[Math.floor(Math.random() * pool.length)]);
    setKey((k) => k + 1);
    setWig(true);
    setTimeout(() => setWig(false), 520);
  };

  return (
    <div className="relative">
      <button
        onClick={click}
        aria-label="Toggle light and dark theme"
        title={dark ? "Too dark? Try the light" : "Too bright? Go dark"}
        className="relative h-7 w-14 cursor-pointer rounded-full border border-line bg-card transition-colors"
      >
        <span
          className={`absolute top-1/2 -translate-y-1/2 text-[9px] font-bold tracking-wide text-mute transition-all ${
            dark ? "right-2" : "left-2"
          }`}
        >
          {dark ? "zZz" : "hi!"}
        </span>
        <span
          className={`absolute top-0.5 grid h-[22px] w-[22px] place-items-center rounded-full bg-fg/10 text-base leading-none transition-all duration-500 ease-[cubic-bezier(0.5,1.8,0.5,0.8)] ${
            dark ? "left-0.5" : "left-[30px]"
          }`}
        >
          <span className={wig ? "wiggle inline-block" : "inline-block"}>{dark ? "🌚" : "🌞"}</span>
        </span>
      </button>
      {msg && (
        <span
          key={key}
          className="bubble pointer-events-none absolute right-0 top-10 z-50 whitespace-nowrap rounded-lg bg-fg px-3 py-1.5 text-xs font-bold text-bg shadow-xl"
        >
          {msg}
        </span>
      )}
    </div>
  );
}

/* ---------------- Loader ---------------- */
export function Loader() {
  const [gone, setGone] = useState(false);
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const a = setTimeout(() => setFade(true), 1500);
    const b = setTimeout(() => setGone(true), 2100);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);
  if (gone) return null;
  return (
    <div
      className={`fixed inset-0 z-[200] grid place-items-center bg-bg transition-opacity duration-500 ${
        fade ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <div style={{ perspective: 600 }}>
          <img src={logoImg} alt="" className="loader-logo h-24 w-24 rounded-2xl" />
        </div>
        <p className="font-script text-5xl text-gold">Zevant Solution</p>
        <div className="h-0.5 w-48 overflow-hidden bg-line">
          <div className="loader-bar h-full bg-gold" />
        </div>
      </div>
    </div>
  );
}

/* ---------------- Scroll progress ---------------- */
export function ScrollBar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed left-0 top-0 z-[90] h-[3px] w-full">
      <div ref={ref} className="h-full origin-left scale-x-0 bg-gold" />
    </div>
  );
}

/* ---------------- Cookie banner ---------------- */
export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (!localStorage.getItem("zv-cookie")) {
        const t = setTimeout(() => setShow(true), 2600);
        return () => clearTimeout(t);
      }
    } catch {
      /* ignore */
    }
  }, []);
  const set = (v: string) => {
    try {
      localStorage.setItem("zv-cookie", v);
    } catch {
      /* ignore */
    }
    setShow(false);
  };
  if (!show) return null;
  return (
    <div className="slideup fixed bottom-4 left-4 right-4 z-[120] mx-auto max-w-xl rounded-2xl border border-line bg-card p-5 shadow-2xl md:left-6 md:right-auto">
      <p className="mb-1 font-display text-xl font-bold">We use cookies 🍪</p>
      <p className="text-sm text-mute">
        Essential cookies keep the site running. Optional ones help us understand what people watch so we can make it
        better. Read our{" "}
        <a href="#/cookies" className="font-bold text-gold underline underline-offset-4">
          Cookie Policy
        </a>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => set("all")}
          className="cursor-pointer rounded-full bg-fg px-5 py-2 text-sm font-bold text-bg transition hover:scale-105"
        >
          Accept all
        </button>
        <button
          onClick={() => set("essential")}
          className="cursor-pointer rounded-full border border-line px-5 py-2 text-sm font-bold transition hover:border-fg"
        >
          Essential only
        </button>
      </div>
    </div>
  );
}
