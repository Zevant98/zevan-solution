import { useEffect, useState } from "react";
import Home from "./Home";
import { Footer, Nav } from "./Layout";
import { About, Legal } from "./Pages";
import { CookieBanner, Loader, ScrollBar } from "./ui";

type Theme = "dark" | "light";

function useHash() {
  const [h, setH] = useState(() => window.location.hash || "#/");
  useEffect(() => {
    const on = () => setH(window.location.hash || "#/");
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return h;
}

export default function App() {
  const hash = useHash();
  const [theme, setThemeState] = useState<Theme>(() =>
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"
  );

  const setTheme = (t: Theme) => {
    setThemeState(t);
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem("zv-theme", t);
    } catch {
      /* ignore */
    }
  };

  const path = hash.replace(/^#/, "") || "/";
  const section = path.startsWith("/s/") ? path.slice(3) : null;
  const page = section ? "home" : path.replace("/", "") || "home";

  useEffect(() => {
    if (section) {
      const t = setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth" }), 80);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0 });
  }, [path, section]);

  let content;
  switch (page) {
    case "about":
      content = <About />;
      break;
    case "privacy":
    case "terms":
    case "cookies":
      content = <Legal kind={page} />;
      break;
    default:
      content = <Home />;
  }

  return (
    <div className="min-h-screen bg-bg text-fg">
      <Loader />
      <ScrollBar />
      <Nav theme={theme} setTheme={setTheme} />
      <main key={page}>{content}</main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
