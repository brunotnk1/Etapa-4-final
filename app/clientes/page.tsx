import { connection } from "next/server";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";

async function ClientesDoBanco() {
  await connection();

  const clientes = await prisma.cliente.findMany({
    include: { maquinas: true },
    orderBy: { nome: "asc" },
  });

  if (clientes.length === 0) {
    return <p className="text-gray-500">Nenhum cliente cadastrado.</p>;
  }

  return (
    <div className="space-y-3">
      {clientes.map((cliente) => {
        const qtd = cliente.maquinas.length;
        return (
          <div key={cliente.id} className="rounded-lg border bg-white p-4 shadow">
            <h2 className="text-lg font-semibold">{cliente.nome}</h2>
            <p className="text-gray-500">
              {qtd} {qtd === 1 ? "máquina" : "máquinas"}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default function PaginaClientes() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Clientes</h1>
      <Suspense fallback={<p className="text-gray-500">Carregando clientes...</p>}>
        <ClientesDoBanco />
      </Suspense>
   
   
      <button>
        <a href="/clientes/novo" className="rounded-lg bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800">
          Adicionar cliente
        </a>
      </button>
     </div>


  );
}