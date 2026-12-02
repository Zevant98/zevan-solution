import type { ReactNode } from "react";
import { EMAIL, PHONE, UPDATED, WHATSAPP } from "./data";
import { Reveal } from "./ui";

function PageShell({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-28 pt-40">
      <p className="slideup mb-4 flex items-center gap-3 font-wide text-xs font-bold uppercase tracking-[0.3em] text-gold">
        <span className="h-px w-10 bg-gold" />
        {eyebrow}
      </p>
      <h1 className="slideup font-display text-5xl font-bold leading-[1.02] md:text-7xl" style={{ animationDelay: "0.1s" }}>
        {title}
      </h1>
      {children}
    </section>
  );
}

/* ----------------------------- About ----------------------------- */
export function About() {
  const values = [
    { t: "Taste first", d: "Technology is a tool. Every frame is chosen, graded and cut by someone with an eye for it." },
    { t: "Speed without shortcuts", d: "AI lets us move in days, not months. We spend the saved time on polish, never on skipping it." },
    { t: "Honest work", d: "Clear scopes, clear prices, no surprises. If an idea will not sell, we will tell you." },
  ];
  return (
    <PageShell
      eyebrow="About us"
      title={
        <>
          We build the ads big brands wish they could make <span className="font-script text-6xl font-normal text-gold md:text-8xl">overnight.</span>
        </>
      }
    >
      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-mute">Last updated: {UPDATED}</p>
      <div className="mt-14 grid gap-10 text-lg text-mute md:grid-cols-2 md:text-xl">
        <Reveal>
          <p>
            Zevant Solution is an AI advertising agency. Brands hire us to turn products into cinematic films and
            AI-led promotional ads that stop the scroll and start conversations.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <p>
            We started because great advertising was locked behind huge budgets: crews, studios, travel, weeks of
            editing. AI changed that. Our job is to use it with taste, so small and growing brands can look as
            premium as they deserve to.
          </p>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-6 md:grid-cols-3">
        {values.map((v, i) => (
          <Reveal key={v.t} delay={i * 120}>
            <div className="h-full rounded-3xl border border-line bg-card p-8">
              <p className="font-script text-5xl text-gold">0{i + 1}</p>
              <h3 className="mt-3 font-display text-2xl font-bold">{v.t}</h3>
              <p className="mt-3 text-mute">{v.d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20 rounded-3xl border border-line bg-card p-10">
        <h2 className="font-display text-3xl font-bold md:text-4xl">What we make</h2>
        <ul className="mt-6 grid gap-3 text-lg text-mute sm:grid-cols-2">
          {[
            "Cinematic product films with no people, only product and light",
            "AI model promo ads with lifelike on-screen talent",
            "Brand films and launch teasers",
            "Vertical cut-downs for Reels, Shorts and TikTok",
            "Scripts, storyboards and ad hooks",
            "Creative testing variants for paid ads",
          ].map((x) => (
            <li key={x} className="flex gap-3">
              <span className="text-gold">✦</span>
              {x}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="rounded-full bg-fg px-7 py-3.5 text-sm font-bold uppercase tracking-widest text-bg">
            Work with us
          </a>
          <a href="#/s/work" className="rounded-full border border-fg px-7 py-3.5 text-sm font-bold uppercase tracking-widest">
            See the films
          </a>
        </div>
      </Reveal>
    </PageShell>
  );
}

/* ----------------------------- Legal ----------------------------- */
type Sec = { h: string; p: string[] };

const contactLine = `Email ${EMAIL} or call/WhatsApp ${PHONE}.`;

const legal: Record<string, { eyebrow: string; title: string; intro: string; sections: Sec[] }> = {
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro:
      "Your privacy matters to us. This policy explains what information Zevant Solution (“we”, “us”) collects, how we use it and the choices you have.",
    sections: [
      {
        h: "1. Information we collect",
        p: [
          "Information you give us: your name, brand name, email address, phone or WhatsApp number and any project details you send through our contact options.",
          "Information collected automatically: basic technical data such as browser type, device, pages viewed and approximate region, collected through cookies and similar technologies if you allow them.",
        ],
      },
      {
        h: "2. How we use your information",
        p: [
          "To reply to enquiries, prepare quotes and deliver the advertising work you request.",
          "To improve our website, portfolio and services, and to keep the site secure.",
          "To send project updates. We will not send marketing messages unless you ask for them.",
        ],
      },
      {
        h: "3. Sharing",
        p: [
          "We do not sell your personal information. We share it only with trusted service providers who help us operate (such as messaging, email, file storage and hosting) and only as needed, or when required by law.",
          "When you contact us through WhatsApp, Instagram or email, those platforms process your messages under their own privacy policies.",
        ],
      },
      {
        h: "4. Third-party content",
        p: [
          "Our site embeds or links to third-party services including Google Drive (our portfolio folder), WhatsApp, Instagram and Google Fonts. They may collect data according to their own policies.",
        ],
      },
      {
        h: "5. Client materials",
        p: [
          "Logos, product images, scripts and other materials you send us are used only to produce your project and are kept confidential. We may show finished work in our portfolio only with your permission.",
        ],
      },
      {
        h: "6. Data retention and security",
        p: [
          "We keep information only as long as needed for the purposes above or to meet legal obligations. We use reasonable technical and organisational measures to protect it, but no online system is completely secure.",
        ],
      },
      {
        h: "7. Your rights",
        p: [
          "You may ask to access, correct or delete the personal information we hold about you, or withdraw consent for optional cookies at any time.",
          contactLine,
        ],
      },
      {
        h: "8. Children",
        p: ["Our services are for businesses and are not directed at children under 16."],
      },
      {
        h: "9. Changes",
        p: [`We may update this policy from time to time. The date at the top shows the latest version: ${UPDATED}.`],
      },
    ],
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms & Conditions",
    intro:
      "By using this website or hiring Zevant Solution, you agree to the terms below. Please read them carefully.",
    sections: [
      {
        h: "1. Our services",
        p: [
          "Zevant Solution creates AI-generated advertising content including product films, AI model promotional videos, brand films and social media edits. The scope, deliverables, timeline and price of each project are agreed in writing (including by WhatsApp or email) before work begins.",
        ],
      },
      {
        h: "2. Quotes and payment",
        p: [
          "Quotes are valid for 14 days. Unless otherwise agreed, an advance payment is required to start, and the balance is due before final files are released. Late payments may pause work.",
          "Advance payments are non-refundable once concept or production work has started.",
        ],
      },
      {
        h: "3. Revisions",
        p: [
          "Each package includes the number of revision rounds stated in the quote. Extra revisions or major changes to an approved concept may be charged separately.",
        ],
      },
      {
        h: "4. Client responsibilities",
        p: [
          "You confirm that you own or have the right to use all brand names, logos, images, product details and other materials you provide, and that your product and claims comply with applicable laws and advertising platform rules.",
        ],
      },
      {
        h: "5. AI-generated content",
        p: [
          "Our work uses AI tools. Results can vary and we cannot guarantee that two generations will be identical. AI model characters are synthetic and do not represent real individuals. You agree to disclose AI-generated content where the law or a platform requires it.",
        ],
      },
      {
        h: "6. Ownership and licence",
        p: [
          "After full payment you receive a commercial licence to use the final delivered ads for your brand across the channels agreed. We keep the right to display the work in our portfolio and social channels unless you ask us not to in writing.",
          "Our tools, processes, concepts not selected, and any pre-existing materials remain our property.",
        ],
      },
      {
        h: "7. Results",
        p: [
          "We craft ads to perform, but we do not guarantee specific sales, views or engagement. Results depend on your product, audience, budget and platform.",
        ],
      },
      {
        h: "8. Limitation of liability",
        p: [
          "To the fullest extent allowed by law, Zevant Solution is not liable for indirect or consequential losses. Our total liability for any claim will not exceed the amount you paid for the project concerned.",
        ],
      },
      {
        h: "9. Website use",
        p: [
          "You may not copy, scrape or reuse the content of this website, including videos and designs, without permission. Sample films shown on this site are for demonstration of our style.",
        ],
      },
      {
        h: "10. Governing law and contact",
        p: [
          "These terms are governed by the laws of Nepal. For questions about these terms:",
          contactLine,
          `Last updated: ${UPDATED}.`,
        ],
      },
    ],
  },
  cookies: {
    eyebrow: "Legal",
    title: "Cookie Policy",
    intro:
      "This page explains what cookies are, which ones this website uses and how you can control them.",
    sections: [
      {
        h: "1. What are cookies?",
        p: [
          "Cookies are small text files stored on your device when you visit a website. Similar technologies, like local storage, serve the same purpose. They help a site remember your choices and understand how it is used.",
        ],
      },
      {
        h: "2. Cookies and storage we use",
        p: [
          "Essential: we store your light or dark theme choice (zv-theme) and your cookie preference (zv-cookie) in your browser's local storage so the site works the way you left it. These do not track you.",
          "Analytics (optional): if you accept all cookies, we may use privacy-friendly analytics to see which pages and films are most viewed. This data is aggregated.",
          "Third-party: embedded or linked services such as Google Fonts, Google Drive, Instagram and WhatsApp may set their own cookies when you use them.",
        ],
      },
      {
        h: "3. Managing cookies",
        p: [
          "You can choose “Accept all” or “Essential only” on our banner. You can also delete or block cookies in your browser settings. To see the banner again, clear this site's data in your browser.",
          "Blocking essential storage may mean your theme preference is not remembered.",
        ],
      },
      {
        h: "4. Updates",
        p: [`We may update this Cookie Policy as our site changes. Last updated: ${UPDATED}.`, contactLine],
      },
    ],
  },
};

export function Legal({ kind }: { kind: "privacy" | "terms" | "cookies" }) {
  const d = legal[kind];
  return (
    <PageShell eyebrow={d.eyebrow} title={d.title}>
      <p className="mt-6 inline-block rounded-full border border-gold px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-gold">
        Last updated: {UPDATED}
      </p>
      <p className="mt-8 max-w-3xl text-xl text-mute">{d.intro}</p>
      <div className="mt-12 space-y-10">
        {d.sections.map((s) => (
          <Reveal key={s.h}>
            <div className="border-t border-line pt-8">
              <h2 className="font-display text-2xl font-bold md:text-3xl">{s.h}</h2>
              <div className="mt-4 space-y-3 text-lg text-mute">
                {s.p.map((x, i) => (
                  <p key={i}>{x}</p>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
