export const DRIVE_URL =
  "https://drive.google.com/drive/folders/1n7bJC2pPT-muGNWDNTIF0_RZI7qHSfdY?usp=sharing";
export const PHONE = "+977 9703069187";
export const PHONE_RAW = "9779703069187";
export const WHATSAPP = `https://wa.me/${PHONE_RAW}`;
export const INSTAGRAM = "https://www.instagram.com/ads_zevantsolution/";
export const EMAIL = "info@zevantsolution.com";
export const UPDATED = "15 June 2026";

export type Vid = {
  id: string;
  title: string;
  brand: string;
  kind: "Product Film" | "Human Promo" | "Featured Reel";
  length: string;
  src: string;
  poster: string;
};

const px = (id: number, slug: string, extra = "") =>
  `https://images.pexels.com/videos/${id}/${slug}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200${extra}`;

export const featured: Vid = {
  id: "f1",
  title: "Ice Cold. Zero Excuses.",
  brand: "Frostline Sparkling",
  kind: "Featured Reel",
  length: "Beverage hero film",
  src: "https://videos.pexels.com/video-files/8816390/8816390-hd_1920_1080_25fps.mp4",
  poster: px(8816390, "pexels-photo-8816390"),
};

export const productFilms: Vid[] = [
  {
    id: "p1",
    title: "Noir Essence",
    brand: "Solenne Fragrance",
    kind: "Product Film",
    length: "Fragrance launch",
    src: "https://videos.pexels.com/video-files/7815751/7815751-hd_1920_1080_25fps.mp4",
    poster: px(7815751, "background-black-bottle-bright-7815751"),
  },
  {
    id: "p2",
    title: "Bloom & Bath",
    brand: "Aurelle Botanicals",
    kind: "Product Film",
    length: "Botanical perfume",
    src: "https://videos.pexels.com/video-files/7815884/7815884-hd_1080_1920_25fps.mp4",
    poster: px(7815884, "background-bath-black-bloom-7815884"),
  },
  {
    id: "p3",
    title: "Midnight Dial",
    brand: "Vantora Watches",
    kind: "Product Film",
    length: "Watch launch",
    src: "https://videos.pexels.com/video-files/11899562/11899562-hd_1920_1080_24fps.mp4",
    poster: px(11899562, "pexels-photo-11899562"),
  },
  {
    id: "p4",
    title: "Macro Time",
    brand: "Kaelith Chronos",
    kind: "Product Film",
    length: "Detail reel",
    src: "https://videos.pexels.com/video-files/26885209/12025981_3840_2160_25fps.mp4",
    poster: px(26885209, "analog-watch-black-cinematic-clock-26885209"),
  },
  {
    id: "p5",
    title: "Stride District",
    brand: "Quellis Footwear",
    kind: "Product Film",
    length: "Sneaker drop",
    src: "https://videos.pexels.com/video-files/40305001/17217608_1920_1080_60fps.mp4",
    poster: px(40305001, "pexels-photo-40305001"),
  },
  {
    id: "p6",
    title: "Navy Hour",
    brand: "Ombrelle Parfums",
    kind: "Product Film",
    length: "Teaser",
    src: "https://videos.pexels.com/video-files/41050178/17567971_3840_2160_50fps.mp4",
    poster: px(41050178, "pexels-photo-41050178"),
  },
];

export const humanAds: Vid[] = [
  {
    id: "h1",
    title: "The Glow Ritual",
    brand: "Mirova Skin",
    kind: "Human Promo",
    length: "AI model · skincare",
    src: "https://videos.pexels.com/video-files/9697683/9697683-uhd_3840_2160_25fps.mp4",
    poster: px(9697683, "pexels-photo-9697683"),
  },
  {
    id: "h2",
    title: "Pure Drops",
    brand: "Tirvana Wellness",
    kind: "Human Promo",
    length: "AI model · essential oil",
    src: "https://videos.pexels.com/video-files/6706921/6706921-hd_1920_1080_25fps.mp4",
    poster: px(6706921, "african-african-american-afro-applying-6706921"),
  },
  {
    id: "h3",
    title: "Sound Check",
    brand: "Brevia Audio",
    kind: "Human Promo",
    length: "AI presenter · headphones",
    src: "https://videos.pexels.com/video-files/8005470/8005470-uhd_3840_2160_25fps.mp4",
    poster: px(8005470, "pexels-photo-8005470"),
  },
];

export const brands: { name: string; style: string }[] = [
  { name: "Solenne", style: "font-display italic font-bold text-4xl" },
  { name: "VANTORA", style: "font-slogan font-bold text-2xl tracking-[0.2em]" },
  { name: "Kaelith", style: "font-script text-5xl" },
  { name: "QUELLIS", style: "font-wide font-extrabold text-3xl tracking-tight" },
  { name: "Ombrelle", style: "font-display font-bold text-4xl" },
  { name: "mirova", style: "font-body font-bold text-4xl tracking-tighter" },
  { name: "AURELLE", style: "font-wide font-semibold text-2xl tracking-[0.35em]" },
  { name: "Tirvana", style: "font-script text-5xl" },
  { name: "BREVIA", style: "font-slogan font-black text-3xl tracking-widest" },
  { name: "Noctivo", style: "font-display italic font-medium text-4xl" },
  { name: "Frostline", style: "font-body font-bold text-3xl tracking-[0.12em] uppercase" },
  { name: "Lumora", style: "font-script text-5xl" },
  { name: "PYRALIS", style: "font-wide font-extrabold text-3xl" },
  { name: "Dravenn", style: "font-display font-extrabold text-4xl" },
  { name: "Hexa & Oak", style: "font-body font-semibold text-3xl italic" },
  { name: "ZIRELLE", style: "font-slogan font-bold text-2xl tracking-[0.25em]" },
];

export const services = [
  {
    n: "01",
    t: "AI Product Cinematics",
    d: "Macro lenses, liquid motion, impossible camera moves. Your product shot like a luxury commercial — without a studio bill.",
  },
  {
    n: "02",
    t: "AI Model Promo Ads",
    d: "Lifelike on-screen talent holding, wearing and loving your product. Casting, styling and direction handled by us.",
  },
  {
    n: "03",
    t: "Brand Films",
    d: "30–90 second stories that explain who you are and why anyone should care. Scored, graded and delivered in 4K.",
  },
  {
    n: "04",
    t: "Reels, Shorts & Story Cuts",
    d: "Every hero film is cut into vertical, square and wide formats, ready for Instagram, TikTok, YouTube and Meta Ads.",
  },
  {
    n: "05",
    t: "Concept & Scriptwriting",
    d: "Hooks, storyboards and shot lists written by humans who understand how people actually scroll and buy.",
  },
  {
    n: "06",
    t: "Variant Testing",
    d: "Ten hooks, five endings, three moods. We make the versions so you can find the one that sells.",
  },
];

export const steps = [
  { n: "01", t: "Brief", d: "A short call or a WhatsApp voice note. Tell us the product, the audience and the feeling." },
  { n: "02", t: "Storyboard", d: "Within 48 hours you get a concept, mood board and frame-by-frame plan to approve." },
  { n: "03", t: "Production", d: "We generate, direct and refine every shot, then grade, score and edit the film." },
  { n: "04", t: "Delivery", d: "Final files in every format, plus two free revision rounds. Launch with confidence." },
];

export const packages = [
  {
    t: "Spark",
    s: "For a single launch",
    items: ["1 cinematic product film", "3 social cut-downs", "1 revision round", "5-day delivery"],
  },
  {
    t: "Studio",
    s: "Most chosen",
    hot: true,
    items: ["3 product films or AI model ads", "10 social cut-downs", "Custom music & grading", "2 revision rounds", "Hook testing set"],
  },
  {
    t: "Signature",
    s: "Monthly partnership",
    items: ["Unlimited concepts", "8+ films every month", "Dedicated creative director", "Priority WhatsApp line"],
  },
];

export const faqs = [
  {
    q: "What exactly is an AI ad?",
    a: "It is a video advertisement where the visuals are generated and directed with AI tools instead of a physical shoot. We combine that with human scripting, editing, sound design and colour so the result feels like a real production.",
  },
  {
    q: "Do the ads have people talking?",
    a: "Our product films are purely visual and cinematic. Our AI model ads feature on-screen talent promoting your product with natural movement. We do not rely on talking-head scripts unless you ask for one.",
  },
  {
    q: "How fast can I get my first ad?",
    a: "Storyboard in 48 hours. A hero film is usually ready in 3 to 5 working days depending on complexity.",
  },
  {
    q: "Can you match my brand colours and style?",
    a: "Yes. Send logos, packaging photos and any references. We build every film around your identity.",
  },
  {
    q: "Which formats do I receive?",
    a: "16:9, 9:16 and 1:1 in up to 4K, plus a compressed version tuned for Meta and TikTok ads.",
  },
];
