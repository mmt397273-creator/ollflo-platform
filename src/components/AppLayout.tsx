import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  UserCircle2,
  ImageIcon,
  FileText,
  Clapperboard,
  Gem,
  User,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/produtos", label: "Produtos", icon: Package },
  { to: "/criar-avatar", label: "Criar Avatar", icon: UserCircle2 },
  { to: "/criar-criativo", label: "Criar Imagem", icon: ImageIcon },
  { to: "/criar-roteiro", label: "Criar Roteiro", icon: FileText },
  { to: "/criar-video", label: "Criar Vídeo", icon: Clapperboard },
  { to: "/planos", label: "Planos", icon: Gem },
  { to: "/conta", label: "Conta", icon: User },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen">
      <TopNav pathname={pathname} />
      <main className="mx-auto max-w-7xl px-5 pb-24 pt-24 md:pt-28">{children}</main>
      <Footer />
    </div>
  );
}

function TopNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#1a1a1a] bg-[#050505]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5">
        <Link to="/dashboard" className="flex items-center gap-3">
  <img
    src="/logo.png"
    alt="Ollflo"
    className="h-9 w-9 object-contain"
  />

  <span className="text-[15px] font-semibold tracking-tight">
    Ollflo<span className="text-[#00d5ff]"> Platform</span>
  </span>
</Link>

        <nav className="hidden items-center gap-0.5 rounded-full border border-[#222] bg-[#0a0a0a]/70 px-1.5 py-1 backdrop-blur lg:flex">
          {NAV.map((n) => {
            const active = pathname === n.to || (n.to !== "/" && pathname.startsWith(n.to));
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`relative rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                  active ? "text-[#00d5ff]" : "text-neutral-400 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-[#00d5ff]/10 ring-1 ring-inset ring-[#00d5ff]/30"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{n.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full border border-[#222] bg-[#0a0a0a] text-neutral-300 lg:hidden"
          aria-label="Menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-[#1a1a1a] bg-[#050505]/95 backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-1 px-5 py-4">
            {NAV.map((n) => {
              const active = pathname === n.to || (n.to !== "/" && pathname.startsWith(n.to));
              const Icon = n.icon;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#00d5ff]/10 text-[#00d5ff] ring-1 ring-[#00d5ff]/25"
                      : "text-neutral-300 hover:bg-white/[0.03]"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                  {n.label}
                </Link>
              );
            })}
          </div>
        </motion.div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] bg-[#050505]/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-neutral-500 md:flex-row">
        <div className="flex items-center gap-2">
          <img
  src="/logo.png"
  alt="Ollflo"
  className="h-6 w-6 object-contain"
/>
          <span className="font-medium text-neutral-300">Ollflo Platform</span>
          <span className="text-neutral-600">© {new Date().getFullYear()}</span>
        </div>
        <div className="flex items-center gap-5">
          <Link to="/planos" className="hover:text-neutral-300">Planos</Link>
          <Link to="/conta" className="hover:text-neutral-300">Conta</Link>
          <span className="hover:text-neutral-300">Suporte</span>
        </div>
      </div>
    </footer>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
      <div className="min-w-0">
        {eyebrow && (
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00d5ff]/25 bg-[#00d5ff]/5 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00d5ff] shadow-[0_0_8px_rgba(0,213,255,0.8)]" />
            {eyebrow}
          </div>
        )}
        <h1 className="text-3xl font-semibold tracking-tight text-gradient-cyan md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-neutral-400">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
