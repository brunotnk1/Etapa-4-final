"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function criarMaquina(formData: FormData) {
  const clienteId = Number(formData.get("clienteId"));
  const modelo = String(formData.get("modelo") ?? "").trim();
  const tipoEquip = String(formData.get("tipoEquip") ?? "Notebook");
  const serial = String(formData.get("serial") ?? "").trim().toUpperCase();

  if (!clienteId || !modelo) {
    throw new Error("Escolha o cliente e preencha o modelo.");
  }

  // 1. Busca o cliente pra saber o prefixo dele
  const cliente = await prisma.cliente.findUnique({ where: { id: clienteId } });
  if (!cliente) {
    throw new Error("Cliente não encontrado.");
  }

  // 2. Busca os IDs que já existem com esse prefixo
  const existentes = await prisma.maquina.findMany({
    where: { id: { startsWith: `${cliente.prefixo}-` } },
    select: { id: true },
  });

  // 3. Calcula o próximo ID (a lógica do proximoID da Etapa 1)
  const numeros = existentes.map((m) => Number(m.id.split("-")[1]));
  const proximo = Math.max(0, ...numeros) + 1;
  const id = `${cliente.prefixo}-${String(proximo).padStart(4, "0")}`;

  // 4. Grava
  await prisma.maquina.create({
    data: {
      id,
      modelo,
      tipoEquip,
      serial: serial || null,
      clienteId,
    },
  });

  redirect("/maquinas");
}