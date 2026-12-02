import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  DRIVE_URL,
  EMAIL,
  INSTAGRAM,
  PHONE,
  PHONE_RAW,
  WHATSAPP,
  brands,
  faqs,
  featured,
  humanAds,
  packages,
  productFilms,
  services,
  steps,
  type Vid,
} from "./data";
import { Reveal, SectionHead, Tilt, logoImg } from "./ui";

/* =============================== HERO =============================== */
function Hero() {
  const [rot, setRot] = useState({ x: -6, y: 10 });
  const stage = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setRot({ x: -py * 18, y: px * 26 });
  };

  return (
    <section id="home" className="relative flex min-h-screen items-center pb-16 pt-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="slideup mb-6 flex items-center gap-3 font-wide text-xs font-bold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-10 bg-gold" />
            AI advertising studio
          </p>
          <h1 className="slideup font-script text-[4.2rem] leading-[0.95] sm:text-[6rem] lg:text-[7.5rem]" style={{ animationDelay: "0.1s" }}>
            <span className="gold-text">Zevant</span>
            <br />
            <span className="pl-6 sm:pl-14">Solution</span>
          </h1>
          <p
            className="slideup mt-8 font-slogan text-lg font-bold uppercase leading-relaxed tracking-[0.14em] sm:text-2xl"
            style={{ animationDelay: "0.25s" }}
          >
            We don&rsquo;t make ads.
            <br />
            <span className="text-gold">We make desire.</span>
          </p>
          <p className="slideup mt-6 max-w-xl text-lg text-mute" style={{ animationDelay: "0.4s" }}>
            Cinematic product films and AI-led promo ads for brands that refuse to look ordinary. Hire us, send a
            brief, and watch your product walk into a blockbuster.
          </p>
          <div className="slideup mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.55s" }}>
            <a
              href="#/s/work"
              className="group relative overflow-hidden rounded-full bg-fg px-8 py-4 text-sm font-bold uppercase tracking-widest text-bg transition hover:scale-105"
            >
              Watch our ads
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-fg px-8 py-4 text-sm font-bold uppercase tracking-widest transition hover:bg-fg hover:text-bg"
            >
              Hire us on WhatsApp
            </a>
          </div>
        </div>

        {/* 3D stage with QR */}
        <div
          ref={stage}
          onMouseMove={onMove}
          onMouseLeave={() => setRot({ x: -6, y: 10 })}
          className="relative mx-auto h-[500px] w-full max-w-[520px]"
          style={{ perspective: 1200 }}
        >
          <div
            className="absolute inset-0 transition-transform duration-300 ease-out"
            style={{ transformStyle: "preserve-3d", transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}
          >
            <div
              className="orbit-a absolute left-1/2 top-1/2 h-[460px] w-[460px] -ml-[230px] -mt-[230px] rounded-full border border-gold/70"
              style={{ transformStyle: "preserve-3d" }}
            />
            <div
              className="orbit-b absolute left-1/2 top-1/2 h-[360px] w-[360px] -ml-[180px] -mt-[180px] rounded-full border border-dashed border-fg/40"
              style={{ transformStyle: "preserve-3d" }}
            />

            {/* spinning cube */}
            <div
              className="absolute right-2 top-6 h-[150px] w-[150px] floaty-2"
              style={{ transformStyle: "preserve-3d", transform: "translateZ(-80px)" }}
            >
              <div className="cube">
                {["f1", "f2", "f3", "f4", "f5", "f6"].map((f) => (
                  <div key={f} className={f}>
                    <img src={logoImg} alt="" />
                  </div>
                ))}
              </div>
            </div>

            {/* QR card */}
            <div
              className="floaty absolute left-1/2 top-1/2 -ml-[120px] -mt-[160px] w-[240px]"
              style={{ transformStyle: "preserve-3d", transform: "translateZ(70px)" }}
            >
              <a
                href={DRIVE_URL}
                target="_blank"
                rel="noreferrer"
                className="block rounded-3xl bg-white p-5 text-center text-black shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
              >
                <p className="mb-3 font-wide text-[10px] font-extrabold uppercase tracking-[0.3em]">Scan to see our work</p>
                <div className="rounded-xl border-2 border-black p-2">
                  <QRCodeSVG
                    value={DRIVE_URL}
                    size={170}
                    level="H"
                    bgColor="#ffffff"
                    fgColor="#000000"
                    imageSettings={{ src: logoImg, height: 38, width: 38, excavate: true }}
                    style={{ width: "100%", height: "auto" }}
                  />
                </div>
                <p className="mt-3 font-script text-3xl leading-none">Zevant Solution</p>
              </a>
            </div>

            <div
              className="floaty-2 absolute bottom-10 left-0 rounded-full border border-gold bg-bg px-4 py-2 font-wide text-xs font-extrabold uppercase tracking-widest"
              style={{ transform: "translateZ(130px)" }}
            >
              4K · Cinematic
            </div>
            <div
              className="floaty absolute bottom-24 right-0 rounded-full bg-gold px-4 py-2 font-wide text-xs font-extrabold uppercase tracking-widest text-black"
              style={{ transform: "translateZ(110px)" }}
            >
              100% AI-made
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============================== STATS =============================== */
function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1600);
          setV(Math.round((1 - Math.pow(1 - p, 3)) * to));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

function Stats() {
  const items = [
    { n: 40, s: "+", l: "Brands served" },
    { n: 220, s: "+", l: "Ads delivered" },
    { n: 48, s: "h", l: "To first storyboard" },
    { n: 12, s: "M+", l: "Views generated" },
  ];
  return (
    <section className="border-y border-line py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
        {items.map((i, k) => (
          <Reveal key={i.l} delay={k * 100}>
            <p className="font-display text-5xl font-bold md:text-6xl">
              <Count to={i.n} suffix={i.s} />
            </p>
            <p className="mt-2 font-wide text-xs font-bold uppercase tracking-[0.2em] text-mute">{i.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* =============================== BRANDS =============================== */
function Brands() {
  const half = Math.ceil(brands.length / 2);
  const rowA = brands.slice(0, half);
  const rowB = brands.slice(half);
  const Row = ({ list, rev }: { list: typeof brands; rev?: boolean }) => (
    <div className="marquee overflow-hidden py-3">
      <div className={`marquee-track ${rev ? "rev" : ""}`}>
        {[...list, ...list, ...list, ...list].map((b, i) => (
          <div
            key={i}
            className="mx-4 flex h-24 min-w-[230px] items-center justify-center rounded-2xl border border-line bg-card px-8 transition duration-300 hover:-translate-y-1 hover:border-gold"
          >
            <span className={`${b.style} whitespace-nowrap`}>{b.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <section id="brands" className="scroll-mt-20 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          eyebrow="Brands we've worked with"
          title={
            <>
              Young labels. <span className="font-script text-6xl font-normal text-gold md:text-8xl">Big ambition.</span>
            </>
          }
          sub="Independent, fast-moving brands who trusted us with their launch."
        />
      </div>
      <Row list={rowA} />
      <Row list={rowB} rev />
    </section>
  );
}

/* =============================== VIDEOS =============================== */
function PlayIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function VideoCard({ v, onOpen, tall, index }: { v: Vid; onOpen: (v: Vid) => void; tall?: boolean; index: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Reveal delay={(index % 3) * 120}>
      <Tilt>
        <button
          onClick={() => onOpen(v)}
          className={`group relative block w-full cursor-pointer overflow-hidden rounded-3xl border border-line bg-card text-left ${
            tall ? "aspect-[16/10] md:aspect-[16/8]" : "aspect-[4/5]"
          }`}
        >
          <video
            ref={ref}
            src={v.src}
            poster={v.poster}
            muted
            loop
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />
          <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 font-wide text-[10px] font-extrabold uppercase tracking-widest text-white backdrop-blur">
            {v.kind}
          </span>
          <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-black opacity-90 transition group-hover:scale-110 group-hover:bg-[#e0b95f]">
            <PlayIcon />
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <p className="font-wide text-[11px] font-bold uppercase tracking-[0.2em] text-[#e0b95f]">{v.brand}</p>
            <p className="mt-1 font-display text-2xl font-bold md:text-3xl">{v.title}</p>
            <p className="mt-1 text-sm font-semibold text-white/85">{v.length}</p>
          </div>
        </button>
      </Tilt>
    </Reveal>
  );
}

function Modal({ v, onClose }: { v: Vid | null; onClose: () => void }) {
  useEffect(() => {
    if (!v) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [v, onClose]);
  if (!v) return null;
  return (
    <div className="fadein fixed inset-0 z-[150] grid place-items-center bg-black/90 p-4" onClick={onClose}>
      <div className="slideup w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between text-white">
          <div>
            <p className="font-wide text-xs font-bold uppercase tracking-widest text-[#e0b95f]">{v.brand}</p>
            <p className="font-display text-2xl font-bold">{v.title}</p>
          </div>
          <button
            onClick={onClose}
            className="cursor-pointer rounded-full border border-white/50 px-5 py-2 text-sm font-bold hover:bg-white hover:text-black"
          >
            Close ✕
          </button>
        </div>
        <video
          src={v.src}
          poster={v.poster}
          controls
          autoPlay
          loop
          playsInline
          className="max-h-[78vh] w-full rounded-2xl bg-black object-contain"
        />
      </div>
    </div>
  );
}

function Work() {
  const [open, setOpen] = useState<Vid | null>(null);
  return (
    <section id="work" className="scroll-mt-20 border-t border-line py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          eyebrow="The showreel"
          title={
            <>
              Ten films. <span className="italic">Zero</span> film crews.
            </>
          }
          sub="Tap any film to watch it full screen with sound. Product films are pure visuals. Our human promos put AI talent in front of your product."
        />

        <div className="mb-20">
          <VideoCard v={featured} onOpen={setOpen} tall index={0} />
        </div>

        <Reveal className="mb-8 flex items-end justify-between gap-4">
          <h3 className="font-display text-3xl font-bold md:text-4xl">
            <span className="mr-3 font-wide text-sm text-gold">A</span>Cinematic product films
          </h3>
          <span className="hidden font-wide text-xs font-bold uppercase tracking-widest text-mute sm:block">6 films</span>
        </Reveal>
        <div className="mb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productFilms.map((v, i) => (
            <VideoCard key={v.id} v={v} onOpen={setOpen} index={i} />
          ))}
        </div>

        <Reveal className="mb-8 flex items-end justify-between gap-4">
          <h3 className="font-display text-3xl font-bold md:text-4xl">
            <span className="mr-3 font-wide text-sm text-gold">B</span>Promos with AI talent
          </h3>
          <span className="hidden font-wide text-xs font-bold uppercase tracking-widest text-mute sm:block">3 films</span>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {humanAds.map((v, i) => (
            <VideoCard key={v.id} v={v} onOpen={setOpen} index={i} />
          ))}
        </div>

        <Reveal className="mt-14 flex flex-wrap items-center gap-4">
          <a
            href={DRIVE_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-fg px-8 py-4 text-sm font-bold uppercase tracking-widest text-bg transition hover:scale-105"
          >
            Open full portfolio
          </a>
          <span className="text-mute">More films live in our Google Drive folder.</span>
        </Reveal>
      </div>
      <Modal v={open} onClose={() => setOpen(null)} />
    </section>
  );
}

/* =============================== SERVICES =============================== */
function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-line py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          eyebrow="What we do"
          title={
            <>
              One studio. <span className="italic">Every</span> kind of ad.
            </>
          }
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 100}>
              <Tilt className="h-full">
                <div className="group h-full rounded-3xl border border-line bg-card p-8 transition-colors duration-300 hover:border-gold">
                  <p className="font-display text-6xl font-bold text-gold transition group-hover:translate-x-2">{s.n}</p>
                  <h3 className="mt-6 font-display text-2xl font-bold">{s.t}</h3>
                  <p className="mt-3 text-mute">{s.d}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================== PROCESS =============================== */
function Process() {
  return (
    <section id="process" className="scroll-mt-20 border-t border-line py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead eyebrow="How it works" title={<>From brief to blockbuster in days.</>} />
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120} className="h-full">
              <div className="h-full bg-bg p-8 transition hover:bg-card">
                <p className="font-script text-6xl text-gold">{s.n}</p>
                <h3 className="mt-4 font-display text-2xl font-bold">{s.t}</h3>
                <p className="mt-3 text-mute">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================== ABOUT TEASER =============================== */
function AboutTeaser() {
  return (
    <section className="border-t border-line py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 font-wide text-xs font-bold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-10 bg-gold" />
            About Zevant
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.05] md:text-6xl">
            Made by people who love film, powered by machines that never sleep.
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="text-lg text-mute md:text-xl">
            Zevant Solution is a small creative team obsessed with one idea: every brand deserves a cinematic
            advertisement, not just the ones with million-dollar budgets. We pair human taste with AI production to
            deliver the look of a big studio at a fraction of the time and cost.
          </p>
          <a
            href="#/about"
            className="mt-8 inline-block border-b-2 border-gold pb-1 font-wide text-sm font-bold uppercase tracking-widest transition hover:text-gold"
          >
            Read our story →
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* =============================== PACKAGES =============================== */
function Packages() {
  return (
    <section id="packages" className="scroll-mt-20 border-t border-line py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          eyebrow="Ways to work with us"
          title={<>Pick your scale.</>}
          sub="Every project is quoted to your goals. Message us and we'll reply with a clear price."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.t} delay={i * 120}>
              <Tilt className="h-full">
                <div
                  className={`flex h-full flex-col rounded-3xl border p-8 ${
                    p.hot ? "border-gold bg-card shadow-[0_0_0_1px_var(--gold)]" : "border-line bg-card"
                  }`}
                >
                  <p className="font-wide text-xs font-bold uppercase tracking-[0.25em] text-gold">{p.s}</p>
                  <h3 className="mt-3 font-script text-6xl">{p.t}</h3>
                  <ul className="mt-6 flex-1 space-y-3">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span className="text-gold">✦</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`${WHATSAPP}?text=${encodeURIComponent(`Hi Zevant Solution, I'm interested in the ${p.t} package.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-8 rounded-full px-6 py-3 text-center text-sm font-bold uppercase tracking-widest transition hover:scale-[1.03] ${
                      p.hot ? "bg-fg text-bg" : "border border-fg"
                    }`}
                  >
                    Get a quote
                  </a>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================== FAQ =============================== */
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-20 border-t border-line py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.4fr]">
        <SectionHead eyebrow="Questions" title={<>Things people ask us.</>} />
        <div>
          {faqs.map((f, i) => (
            <Reveal key={f.q}>
              <div className="border-b border-line">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-xl font-bold md:text-2xl">{f.q}</span>
                  <span className={`text-3xl text-gold transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}>+</span>
                </button>
                <div
                  className="grid transition-all duration-500"
                  style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-mute">{f.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================== CONTACT =============================== */
function Contact() {
  const [f, setF] = useState({ name: "", brand: "", type: "Cinematic product film", msg: "" });
  const text = `Hi Zevant Solution! I'm ${f.name || "(name)"} from ${f.brand || "(brand)"}. I'm looking for: ${f.type}. ${f.msg}`;
  const field =
    "w-full rounded-xl border border-line bg-transparent px-4 py-3.5 font-medium outline-none transition placeholder:text-mute/60 focus:border-gold";

  const ways = [
    { l: "Call", v: PHONE, h: `tel:+${PHONE_RAW}` },
    { l: "WhatsApp", v: PHONE, h: WHATSAPP },
    { l: "Instagram", v: "@ads_zevantsolution", h: INSTAGRAM },
    { l: "Email", v: EMAIL, h: `mailto:${EMAIL}` },
  ];

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          eyebrow="Let's talk"
          title={
            <>
              Ready to make your brand <span className="font-script text-6xl font-normal text-gold md:text-8xl">unforgettable?</span>
            </>
          }
        />
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="divide-y divide-line rounded-3xl border border-line bg-card">
              {ways.map((w) => (
                <a
                  key={w.l}
                  href={w.h}
                  target={w.h.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 px-7 py-6 transition hover:bg-fg hover:text-bg first:rounded-t-3xl last:rounded-b-3xl"
                >
                  <div>
                    <p className="font-wide text-xs font-bold uppercase tracking-[0.25em] text-gold group-hover:text-bg">{w.l}</p>
                    <p className="mt-1 break-all font-display text-xl font-bold md:text-2xl">{w.v}</p>
                  </div>
                  <span className="text-2xl transition group-hover:translate-x-2">→</span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.open(`${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
              }}
              className="space-y-4 rounded-3xl border border-line bg-card p-7"
            >
              <p className="font-display text-2xl font-bold">Send a quick brief</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <input className={field} placeholder="Your name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                <input className={field} placeholder="Brand name" value={f.brand} onChange={(e) => setF({ ...f, brand: e.target.value })} />
              </div>
              <select className={`${field} bg-card`} value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>
                <option>Cinematic product film</option>
                <option>AI model promo ad</option>
                <option>Brand film</option>
                <option>Reels / Shorts set</option>
                <option>Monthly partnership</option>
              </select>
              <textarea
                rows={4}
                className={field}
                placeholder="Tell us about your product and the feeling you want..."
                value={f.msg}
                onChange={(e) => setF({ ...f, msg: e.target.value })}
              />
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-fg px-7 py-3.5 text-sm font-bold uppercase tracking-widest text-bg transition hover:scale-105"
                >
                  Send on WhatsApp
                </button>
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(text)}`}
                  className="rounded-full border border-fg px-7 py-3.5 text-sm font-bold uppercase tracking-widest transition hover:bg-fg hover:text-bg"
                >
                  Send by email
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Brands />
      <Work />
      <Services />
      <Process />
      <AboutTeaser />
      <Packages />
      <Faq />
      <Contact />
    </>
  );
}
