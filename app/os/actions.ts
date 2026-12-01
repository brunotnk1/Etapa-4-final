"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { Status, StatusItem } from "@/tipos";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// O formato dos dados que o formulário vai mandar
export type DadosNovaOS = {
  maquinaId: string;
  data: string;
  tecnico: string;
  status: Status;
  pendencia: string;
  diagnostico: string;
  observacoes: string;
  itens: { problema: string; servico: string; status: StatusItem }[];
};

export async function criarOrdem(dados: DadosNovaOS) {
  // Validação no servidor
  if (!dados.maquinaId || !dados.data || !dados.tecnico.trim()) {
    throw new Error("Preencha a máquina, a data e o técnico.");
  }
  if (dados.status !== "Concluído" && !dados.pendencia.trim()) {
    throw new Error("Descreva a pendência.");
  }

  // Próximo número de OS: mesma lógica do ID da máquina
  const existentes = await prisma.ordemServico.findMany({ select: { numero: true } });
  const numeros = existentes.map((o) => Number(o.numero.split("-")[1]));
  const proximo = Math.max(0, ...numeros) + 1;
  const numero = `OS-${String(proximo).padStart(4, "0")}`;

  // Grava a OS e as linhas de uma vez
  await prisma.ordemServico.create({
    data: {
      numero,
      maquinaId: dados.maquinaId,
      data: new Date(dados.data),
      tecnico: dados.tecnico.trim(),
      status: dados.status,
      pendencia: dados.status === "Concluído" ? "Nenhuma" : dados.pendencia.trim(),
      diagnostico: dados.diagnostico.trim() || null,
      observacoes: dados.observacoes.trim() || null,
      itens: {
        create: dados.itens
          .filter((i) => i.problema.trim() || i.servico.trim())
          .map((i) => ({
            problema: i.problema.trim(),
            servico: i.servico.trim(),
            status: i.status,
          })),
      },
    },
  });

  redirect("/maquinas");
}

export async function adicionarFotos(formData: FormData) {
  const numero = String(formData.get("ordemNumero") ?? "");

  // Segurança: o número vira nome de pasta, então só aceita o formato OS-0000
  if (!/^OS-\d{4}$/.test(numero)) {
    throw new Error("OS inválida.");
  }

  const os = await prisma.ordemServico.findUnique({ where: { numero } });
  if (!os) {
    throw new Error("OS não encontrada.");
  }

  // Todos os arquivos escolhidos no campo "fotos"
  const arquivos = formData
    .getAll("fotos")
    .filter((a): a is File => a instanceof File && a.size > 0 && a.type.startsWith("image/"));

  const pasta = path.join(process.cwd(), "public", "uploads", numero);
  await mkdir(pasta, { recursive: true });

  for (const arquivo of arquivos) {
    const extensao = path.extname(arquivo.name).toLowerCase() || ".jpg";
    const nome = `${crypto.randomUUID()}${extensao}`;

    const bytes = Buffer.from(await arquivo.arrayBuffer());
    await writeFile(path.join(pasta, nome), bytes);

    await prisma.foto.create({
      data: { arquivo: `${numero}/${nome}`, ordemNumero: numero },
    });
  }

  redirect(`/maquinas/${os.maquinaId}`);
}