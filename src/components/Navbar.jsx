import { useEffect, useState } from "react";

function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    setIsDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  const toggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem("theme", nextTheme ? "dark" : "light");
  };

  const links = [
    { href: "#about", label: "A propos" },
    { href: "#skills", label: "Competences" },
    { href: "#certificates", label: "Certificats" },
    { href: "#projects", label: "Projets" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200/80 bg-white/75 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/70">
      <nav className="section-container flex h-16 items-center justify-between">
        <a href="#hero" className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Omar Nachit
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-600 transition hover:text-brand-500 dark:text-zinc-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="rounded-full border border-zinc-300 px-3 py-1.5 text-sm font-medium transition hover:border-brand-500 hover:text-brand-500 dark:border-zinc-700"
            aria-label="Activer le mode sombre"
            type="button"
          >
            {isDark ? "Light" : "Dark"}
          </button>

          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="rounded-full border border-zinc-300 px-3 py-1.5 text-sm font-medium transition hover:border-brand-500 hover:text-brand-500 dark:border-zinc-700 md:hidden"
            type="button"
            aria-label="Ouvrir le menu"
          >
            Menu
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95 md:hidden">
          <div className="section-container flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-zinc-600 transition hover:text-brand-500 dark:text-zinc-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
