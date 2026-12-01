import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { criarMaquina } from "../actions";

const campo = "mt-1 w-full rounded-lg border px-3 py-2";
const rotulo = "block text-sm font-medium text-gray-700";

// Busca os clientes no banco e monta o formulário
async function FormularioMaquina() {
  await connection();
  const clientes = await prisma.cliente.findMany({ orderBy: { nome: "asc" } });

  return (
    <form action={criarMaquina} className="space-y-4 rounded-lg border bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold">Nova máquina</h1>

      <label className={rotulo}>
        Cliente
        <select name="clienteId" required className={campo}>
          <option value="">Escolha o cliente...</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome} ({c.prefixo})
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={rotulo}>
          Modelo
          <input name="modelo" required placeholder="Dell Latitude 5420" className={campo} />
        </label>
        <label className={rotulo}>
          Tipo de equipamento
          <select name="tipoEquip" className={campo}>
            <option>Notebook</option>
            <option>Desktop</option>
            <option>All-in-One</option>
            <option>Servidor</option>
            <option>Outro</option>
          </select>
        </label>
      </div>

      <label className={rotulo}>
        Serial (opcional)
        <input name="serial" className={`${campo} uppercase`} />
      </label>

      <p className="text-sm text-gray-500">O ID (ex.: VER-0003) é gerado automaticamente pelo prefixo do cliente.</p>

      <button type="submit" className="rounded-lg bg-blue-700 px-5 py-2 font-semibold text-white hover:bg-blue-800">
        Salvar máquina
      </button>
    </form>
  );
}

export default function NovaMaquina() {
  return (
    <Suspense fallback={<p className="text-gray-500">Carregando...</p>}>
      <FormularioMaquina />
    </Suspense>
  );
}