import Link from "next/link";
import type { Maquina } from "../tipos";

type CardMaquinaProps = {
  maquina: Maquina;
};

export default function CardMaquina({ maquina }: CardMaquinaProps) {
  return (
    <Link
      href={`/maquinas/${maquina.id}`}
      className="block rounded-lg border bg-white p-4 shadow-sm hover:border-blue-400"
    >
      <div className="flex items-start justify-between">
        <h2 className="text-lg font-bold text-blue-700">{maquina.id}</h2>
        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">{maquina.tipo}</span>
      </div>
      <p className="text-sm font-medium">{maquina.cliente}</p>
      <p className="text-sm text-gray-500">{maquina.modelo}</p>
      <p className="mt-3 text-sm font-medium text-blue-700">Ver ficha →</p>
    </Link>
  );
}