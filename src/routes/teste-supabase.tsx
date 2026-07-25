import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "../lib/supabase";

export const Route = createFileRoute("/teste-supabase")({
  component: TesteSupabase,
});

function TesteSupabase() {

  async function testar() {
    const { data, error } = await supabase
      .from("teste")
      .select("*");

    console.log(data);
    console.log(error);
  }

  return (
    <div className="p-10">
      <h1>Teste Supabase</h1>

      <button 
        onClick={testar}
        className="btn-primary"
      >
        Testar conexão
      </button>
    </div>
  );
}