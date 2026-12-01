import { criarCliente } from "../actions";

const campo = "mt-1 w-full rounded-lg border px-3 py-2";
const rotulo = "block text-sm font-medium text-gray-700";

export default function NovoCliente() {
  return (
    <form action={criarCliente} className="space-y-4 rounded-lg border bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold">Novo cliente</h1>

      <label className={rotulo}>
        Nome
        <input name="nome" required className={campo} />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={rotulo}>
          Tipo
          <select name="tipo" className={campo}>
            <option>Mensal</option>
            <option>Avulso</option>
          </select>
        </label>
        <label className={rotulo}>
          Prefixo (3 letras; avulso usa AVL)
          <input name="prefixo" maxLength={3} placeholder="VER" className={`${campo} uppercase`} />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={rotulo}>
          Contato
          <input name="contato" className={campo} />
        </label>
        <label className={rotulo}>
          Departamento
          <input name="departamento" className={campo} />
        </label>
      </div>

      <button type="submit" className="rounded-lg bg-blue-700 px-5 py-2 font-semibold text-white hover:bg-blue-800">
        Salvar cliente
      </button>
    </form>
  );
}