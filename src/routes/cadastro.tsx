import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { signUp } from "../auth/auth";

export const Route = createFileRoute("/cadastro")({
  component: CadastroPage,
});

function CadastroPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleCadastro(e: React.FormEvent) {
    e.preventDefault();

    const { error } = await signUp(email, password);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Conta criada com sucesso!");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-8">
        <h1 className="mb-6 text-center text-3xl font-bold text-white">
          Criar Conta
        </h1>

        <form onSubmit={handleCadastro} className="space-y-4">
          <input
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 text-white"
          />

          <input
            type="password"
            placeholder="Sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 text-white"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-cyan-500 p-3 font-bold text-black"
          >
            Criar Conta
          </button>
        </form>
      </div>
    </div>
  );
}