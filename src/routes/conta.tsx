import { useEffect, useState } from "react";
import { getUser, signOut } from "../auth/auth";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LogOut, History as HistoryIcon } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "../components/AppLayout";
import { useStore } from "../lib/store";

export const Route = createFileRoute("/conta")({
  component: AccountPage,
});

function AccountPage() {
  const { history } = useStore();
  const navigate = useNavigate();

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function loadUser() {
      const data = await getUser();
      console.log("USUÁRIO:", data);
      setUser(data);
    }

    loadUser();
  }, []);

async function handleLogout() {
  await signOut();

  toast.success("Sessão encerrada");

  window.location.href = "/";
}

  return (
    <div>
      <PageHeader
        eyebrow="Conta"
        title="Seu perfil"
        description="Gerencie sua conta e suas preferências na Ollflo Platform."
      />

      <div className="grid gap-6 md:grid-cols-[320px_1fr]">

        <div className="glass-card p-6 text-center">

          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-[#00d5ff] to-[#0088aa] text-3xl font-semibold text-[#001318] shadow-[0_0_40px_rgba(0,213,255,0.4)]">
            O
          </div>

          <div className="mt-4 text-lg font-semibold">
            Membro Ollflo
          </div>

          <div className="text-sm text-neutral-400">
            {user?.email ?? "Carregando..."}
          </div>

          <button
            onClick={handleLogout}
            className="btn-ghost mt-6 inline-flex w-full items-center justify-center gap-2"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>

        </div>


        <div className="space-y-6">

          <div className="glass-card p-6">

            <div className="flex items-center justify-between gap-4">

              <div>
                <div className="text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
                  Assinatura
                </div>

                <div className="mt-1 text-lg font-semibold">
                  Ollflo Platform
                </div>

                <div className="text-sm text-neutral-400">
                  Escolha o plano ideal e desbloqueie o uso ilimitado das ferramentas.
                </div>
              </div>

              <Link
                to="/planos"
                className="btn-primary shrink-0"
              >
                Ver planos
              </Link>

            </div>

          </div>


          <div className="glass-card p-6">

            <div className="mb-4 flex items-center justify-between">

              <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
                <HistoryIcon className="h-4 w-4" />
                Histórico recente
              </div>

              <Link
                to="/historico"
                className="text-[12px] font-medium text-[#00d5ff] hover:underline"
              >
                Ver tudo
              </Link>

            </div>


            {history.length === 0 ? (

              <p className="text-sm text-neutral-400">
                Nenhum projeto ainda.
              </p>

            ) : (

              <div className="divide-y divide-[#1a1a1a]">

                {history.slice(0, 5).map((h) => (

                  <div
                    key={h.id}
                    className="flex items-center justify-between py-3"
                  >

                    <div>

                      <div className="text-sm font-medium">
                        {h.productName ?? h.type}
                      </div>

                      <div className="text-xs text-neutral-500">
                        {h.type} ·{" "}
                        {new Date(h.date).toLocaleDateString("pt-BR")}
                      </div>

                    </div>

                    <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] text-emerald-300">
                      {h.status}
                    </span>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}