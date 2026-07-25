import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { signIn } from "../auth/auth";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    const { data, error } = await signIn(email, password);

console.log("LOGIN DATA:", data);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Login realizado!");
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-8">

        <h1 className="mb-6 text-center text-3xl font-bold text-white">
          Entrar
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">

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
            Entrar
          </button>

        </form>

        <div className="mt-5 text-center text-sm text-zinc-400">
          Não tem conta?{" "}
          <Link to="/cadastro" className="text-cyan-400">
            Criar agora
          </Link>
        </div>

      </div>
    </div>
  );
}