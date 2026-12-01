"use client";

export default function BotaoImprimir() {
  return (
    <button
      onClick={() => window.print()}
      className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
    >
      Salvar em PDF / Imprimir
    </button>
  );
}