import { ArrowUp } from "lucide-react";

export function TaskCard() {
  return (
    <div className="bg-zinc-800 w-[400px] h-[150px] rounded-xl outline -outline-offset-1 outline-white/10 mt-7 mb-4  flex flex-col p-4">
      <h1 className="text-lg font-medium text-white">📝 Adicionar Tarefas</h1>
      <div className="h-full w-full flex justify-center items-center gap-2">
        <input
          type="text"
          placeholder="Digite uma tarefa..."
          className="bg-zinc-900 text-white px-2 py-3 rounded-lg outline-none border border-white/10 w-[80%]"
          id="task-input"
        />

        <button className="bg-white flex px-2 py-2 rounded-xl cursor-pointer items-center justify-center font-semibold gap-1.5">
          <ArrowUp size={20} />
          Enviar
        </button>
      </div>
    </div>
  );
}
