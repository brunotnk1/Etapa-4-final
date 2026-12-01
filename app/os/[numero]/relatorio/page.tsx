import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import BotaoImprimir from "@/components/BotaoImprimir";

type Props = {
  params: Promise<{ numero: string }>;
};

const coresItem: Record<string, string> = {
  Resolvido: "bg-green-100 text-green-700",
  Pendente: "bg-amber-100 text-amber-700",
};

function formatarData(data: Date) {
  return data.toLocaleDateString("pt-BR", { timeZone: "UTC" });
}

function Dado({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="border-b border-r p-2 [&:nth-child(4n)]:border-r-0 [&:nth-child(n+5)]:border-b-0">
      <span className="block text-[10px] uppercase tracking-wide text-gray-500">{rotulo}</span>
      <b className="text-sm">{valor}</b>
    </div>
  );
}

async function Relatorio({ params }: Props) {
  await connection();
  const { numero } = await params;

  const os = await prisma.ordemServico.findUnique({
    where: { numero },
    include: {
      maquina: { include: { cliente: true } },
      itens: true,
      fotos: true,
    },
  });

  if (!os) {
    notFound();
  }

  const cliente = os.maquina.cliente;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between print:hidden">
        <p className="text-sm text-gray-500">
          Na janela de impressão, escolha <b>Salvar como PDF</b> e ative <b>Gráficos de fundo</b>.
        </p>
        <BotaoImprimir />
      </div>

      <article className="mx-auto max-w-[210mm] bg-white shadow-md [print-color-adjust:exact] print:shadow-none">
        {/* Faixa azul */}
        <header className="flex items-center gap-4 bg-blue-700 px-6 py-4 text-white">
          <span className="text-lg font-extrabold">IT Services</span>
          <h1 className="flex-1 text-xl font-bold">Relatório de Manutenção</h1>
          <div className="text-right leading-tight">
            <p className="text-xs opacity-80">{os.maquina.modelo}</p>
            <p className="text-2xl font-extrabold">{os.maquina.id}</p>
          </div>
        </header>

        <div className="space-y-4 p-6">
          {/* Dados: 2 linhas de 4 */}
          <section className="grid grid-cols-4 overflow-hidden rounded-md border">
            <Dado rotulo="Data" valor={formatarData(os.data)} />
            <Dado rotulo="Nº da OS" valor={os.numero} />
            <Dado rotulo="Máquina" valor={os.maquina.tipoEquip} />
            <Dado rotulo="Técnico" valor={os.tecnico} />
            <Dado rotulo="Cliente" valor={cliente.nome} />
            <Dado rotulo="Contato" valor={cliente.contato ?? "—"} />
            <Dado rotulo="Departamento" valor={cliente.departamento ?? "—"} />
            <Dado rotulo="Categoria" valor="—" />
          </section>

          {/* Problema → Serviço → Status */}
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-blue-50 text-left text-xs uppercase text-blue-900">
                <th className="p-2">Problema encontrado</th>
                <th className="w-6"></th>
                <th className="p-2">Serviço realizado</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {os.itens.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-2 text-center text-gray-400">—</td>
                </tr>
              ) : (
                os.itens.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="p-2">{item.problema}</td>
                    <td className="text-center text-blue-700">→</td>
                    <td className="p-2">{item.servico}</td>
                    <td className="p-2">
                      <span className={`rounded-full px-2 py-0.5 text-xs ${coresItem[item.status] ?? "bg-gray-100 text-gray-600"}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <section>
            <h2 className="border-b-2 border-blue-700 pb-1 text-xs font-bold uppercase text-blue-900">Diagnóstico</h2>
            <p className="mt-1 whitespace-pre-line text-sm">{os.diagnostico ?? "—"}</p>
          </section>

          <section>
            <h2 className="border-b-2 border-blue-700 pb-1 text-xs font-bold uppercase text-blue-900">Observações</h2>
            <p className="mt-1 whitespace-pre-line text-sm">
              {os.observacoes ?? "—"}
              {os.status !== "Concluído" && (
                <>
                  <br />
                  <b>Pendência:</b> {os.pendencia}
                </>
              )}
            </p>
          </section>

          {os.fotos.length > 0 && (
            <section className="break-inside-avoid">
              <h2 className="border-b-2 border-blue-700 pb-1 text-xs font-bold uppercase text-blue-900">Fotos</h2>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {os.fotos.map((foto) => (
                  <img
                    key={foto.id}
                    src={`/uploads/${foto.arquivo}`}
                    alt={foto.legenda ?? "Foto do atendimento"}
                    className="h-40 w-full rounded border object-cover"
                  />
                ))}
              </div>
            </section>
          )}

          {/* Assinaturas */}
          <footer className="flex justify-around pt-12 text-center text-sm font-semibold break-inside-avoid">
            <div className="w-2/5 border-t border-gray-700 pt-1">IT Services</div>
            <div className="w-2/5 border-t border-gray-700 pt-1">Cliente</div>
          </footer>
        </div>
      </article>
    </div>
  );
}

export default function PaginaRelatorio(props: Props) {
  return (
    <Suspense fallback={<p className="text-gray-500">Carregando...</p>}>
      <Relatorio {...props} />
    </Suspense>
  );
}