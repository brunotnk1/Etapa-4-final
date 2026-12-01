import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import FormNovaOS from "@/components/FormNovaOS";
import type { Maquina } from "@/tipos";

async function FormularioOS() {
  await connection();

  const registros = await prisma.maquina.findMany({
    include: { cliente: true },
    orderBy: { id: "asc" },
  });

  const maquinas: Maquina[] = registros.map((r) => ({
    id: r.id,
    cliente: r.cliente.nome,
    modelo: r.modelo,
    tipo: r.cliente.tipo === "Avulso" ? "Avulso" : "Mensal",
  }));

  return <FormNovaOS maquinas={maquinas} />;
}

export default function PaginaNovaOS() {
  return (
    <Suspense fallback={<p className="text-gray-500">Carregando...</p>}>
      <FormularioOS />
    </Suspense>
  );
}