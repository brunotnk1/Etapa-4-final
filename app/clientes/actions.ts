"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function criarCliente(formData: FormData) {
  const nome = String(formData.get("nome") ?? "").trim();
  const tipo = formData.get("tipo") === "Avulso" ? "Avulso" : "Mensal";
  const contato = String(formData.get("contato") ?? "").trim();
  const departamento = String(formData.get("departamento") ?? "").trim();

  // Avulsos dividem o prefixo AVL; mensais usam o que foi digitado
  const prefixo =
    tipo === "Avulso" ? "AVL" : String(formData.get("prefixo") ?? "").trim().toUpperCase();

  if (!nome || !/^[A-Z]{3}$/.test(prefixo)) {
    throw new Error("Preencha o nome e um prefixo de 3 letras.");
  }

  await prisma.cliente.create({
    data: {
      nome,
      prefixo,
      tipo,
      contato: contato || null,
      departamento: departamento || null,
    },
  });

  redirect("/clientes");
}