import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { adicionarFotos } from "@/app/os/actions";

type Props = {
  params: Promise<{ id: string }>;
};

const coresStatus: Record<string, string> = {
  Concluído: "bg-green-100 text-green-700",
  Pendente: "bg-amber-100 text-amber-700",
  Resolvido: "bg-blue-100 text-blue-700",
};

function formatarData(data: Date) {
  return data.toLocaleDateString("pt-BR", { timeZone: "UTC" });
}

async function Ficha({ params }: Props) {
  await connection();
  const { id } = await params;

  const maquina = await prisma.maquina.findUnique({
    where: { id },
    include: {
      cliente: true,
      ordens: {
        include: { itens: true, fotos: true },
        orderBy: { data: "desc" },
      },
    },
  });

  if (!maquina) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">
            {maquina.cliente.nome} · {maquina.cliente.tipo}
          </p>
          <h1 className="text-2xl font-bold">
            {maquina.id} <span className="font-normal text-gray-500">{maquina.modelo}</span>
          </h1>
        </div>
        <Link href="/os/nova" className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800">
          + Nova OS
        </Link>
      </div>

      <dl className="grid gap-4 rounded-lg border bg-white p-4 sm:grid-cols-3">
        <div>
          <dt className="text-xs uppercase text-gray-400">Equipamento</dt>
          <dd className="font-medium">{maquina.tipoEquip}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase text-gray-400">Serial</dt>
          <dd className="font-medium">{maquina.serial ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase text-gray-400">Atendimentos</dt>
          <dd className="font-medium">{maquina.ordens.length}</dd>
        </div>
      </dl>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Histórico</h2>
        {maquina.ordens.length === 0 ? (
          <p className="text-gray-500">Nenhum atendimento registrado.</p>
        ) : (
          maquina.ordens.map((os) => (
            <div key={os.numero} className="rounded-lg border bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="font-semibold">
                  {os.numero} · {formatarData(os.data)} · {os.tecnico}
                </p>
                <span className={`rounded-full px-2 py-0.5 text-xs ${coresStatus[os.status] ?? "bg-gray-100"}`}>
                  {os.status}
                </span>
              </div>

              {os.itens.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm">
                  {os.itens.map((item) => (
                    <li key={item.id}>
                      {item.problema} → {item.servico} <span className="text-gray-400">({item.status})</span>
                    </li>
                  ))}
                </ul>
              )}

              {os.status !== "Concluído" && (
                <p className="mt-2 text-sm text-amber-700">Pendência: {os.pendencia}</p>
              )}

              {os.fotos.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {os.fotos.map((foto) => (
                    <a key={foto.id} href={`/uploads/${foto.arquivo}`} target="_blank">
                      <img
                        src={`/uploads/${foto.arquivo}`}
                        alt={foto.legenda ?? "Foto do atendimento"}
                        className="h-28 w-full rounded-md border object-cover"
                      />
                    </a>
                  ))}
                </div>
              )}

              <form action={adicionarFotos} className="mt-3 flex items-center gap-2">
                <input type="hidden" name="ordemNumero" value={os.numero} />
                <input type="file" name="fotos" accept="image/*" multiple required className="text-sm" />
                <button type="submit" className="rounded-lg border px-3 py-1 text-sm hover:bg-gray-50">
                  Enviar fotos
                </button>
              </form>
            
        <Link href={`/os/${os.numero}/relatorio`} className="text-sm font-medium text-blue-700 hover:underline">
  Relatório
</Link>  
        </div>
        ))
        )}
      </section>
    </div>
  );
}

export default function PaginaFicha(props: Props) {
  return (
    <Suspense fallback={<p className="text-gray-500">Carregando...</p>}>
      <Ficha {...props} />
    </Suspense>
  );
}