import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

const links = [
  { label: "Início", href: "#home" },
  { label: "Como funciona", href: "#how" },
  { label: "Recursos", href: "#features" },
  { label: "Planos", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
            scrolled ? "glass-strong shadow-glow" : ""
          }`}
        >
          <a href="#home" className="flex items-center gap-2">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#00D5FF] to-[#4be3ff] text-black font-black">
              O
            </span>
            <span className="font-display text-xl font-bold tracking-tight">
              Ollflo
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">

            <Link
              to="/login"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
            >
              Entrar
            </Link>

            <Link
              to="/cadastro"
              className="btn-neon btn-neon-hover rounded-xl px-4 py-2 text-sm"
            >
              Começar agora
            </Link>

          </div>

          <button
            className="lg:hidden md:hidden p-2 -mr-2"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-2 glass-strong rounded-2xl p-4 animate-fade-up">
            <nav className="flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-muted-foreground hover:text-foreground py-2"
                >
                  {l.label}
                </a>
              ))}

              <div className="flex gap-2 pt-2 border-t border-white/10">

                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center py-2 text-sm rounded-xl glass"
                >
                  Entrar
                </Link>

                <Link
                  to="/cadastro"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center py-2 text-sm rounded-xl btn-neon"
                >
                  Começar
                </Link>

              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}