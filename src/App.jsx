import { TaskCard } from "./components/TaskCard"
import { Task } from "./components/Task"

function App() {

const tarefas = [
  {task: 'Estudar React', done: true},
  {task: 'Estudar TypeScript', done: true},
  {task: 'Estudar Postgres', done: true},
]

  return (
    <div className="bg-zinc-900 w-screen h-screen flex flex-col items-center">
      <TaskCard />
      <ul>
        {tarefas.map((item, index) => (
          <Task key={index} task={item.task} done={item.done} />
        ))}
      </ul>
    </div>
  )
}

export default App
