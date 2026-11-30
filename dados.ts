import type { Maquina } from "@/tipos";

export const maquinas: Maquina[] = [
  { id: "AVL-0001", cliente: "Kayne", modelo: "Dell Inspiron 15", tipo: "Avulso" },
  { id: "VER-0001", cliente: "Vero Verde", modelo: "Dell Latitude 5420", tipo: "Mensal" },
  { id: "VER-0002", cliente: "Vero Verde", modelo: "HP ProDesk 400", tipo: "Mensal" },
];

export const clientes = [...new Set(maquinas.map((m) => m.cliente))];