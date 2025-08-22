import { Trash } from "lucide-react";

export function Task(props) {
  return (
    <div className="bg-zinc-800 w-[400px] h-auto rounded-xl outline -outline-offset-1 outline-white/10 p-3 mt-3 text-white flex items-center justify-between">
      <span className="cursor-pointer">{props.task}</span>
      <button className="bg-zinc-900 text-white p-2 rounded-lg cursor-pointer outline -outline-offset-1 outline-white/10">
        <Trash />
      </button>
    </div>
  );
}
