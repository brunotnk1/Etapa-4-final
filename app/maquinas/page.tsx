import { connection } from "next/server";
import { Suspense } from "react";
import ListaMaquinas from "@/components/ListaMaquinas";
import { prisma } from "@/lib/prisma";
import type { Maquina } from "@/tipos";

// Componente que busca as máquinas no banco
export async function MaquinasDoBanco() {
await connection();

  const registros = await prisma.maquina.findMany({
    include: { cliente: true },
    orderBy: { id: "asc" },
  });

  // Converte do formato do banco pro formato que a ListaMaquinas espera
  const maquinas: Maquina[] = registros.map((r) => ({
    id: r.id,
    cliente: r.cliente.nome,
    modelo: r.modelo,
    tipo: r.cliente.tipo === "Avulso" ? "Avulso" : "Mensal",
  }));

  return <ListaMaquinas maquinas={maquinas} />;
}

export default function PaginaMaquinas() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Máquinas</h1>
      <Suspense fallback={<p className="text-gray-500">Carregando máquinas...</p>}>
        <MaquinasDoBanco />
      </Suspense>
<button>
        <a href="/maquinas/novo" className="rounded-lg bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800">
          Adicionar máquina
        </a>
      </button>

    </div>
  );
}