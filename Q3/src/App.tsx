import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";
import type { Filter, NewTask, Task } from "./types";

const filters: Filter[] = ["all", "pending", "done"];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Figma prototype", subject: "Front End", done: false },
  ]);
  const [filter, setFilter] = useState<Filter>("all");

  const addTask = (task: NewTask): void =>
    setTasks((list) => [...list, { ...task, id: Date.now(), done: false }]);
  const toggleTask = (id: number): void =>
    setTasks((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTask = (id: number): void =>
    setTasks((list) => list.filter((t) => t.id !== id));

  const visible = tasks.filter((t) => filter === "all" || t.done === (filter === "done"));

  return (
    <main>
      <h1>Assignment Tracker</h1>
      <TaskForm onAdd={addTask} />
      <div>
        {filters.map((f) => (
          <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      {visible.length === 0 && <p>No assignments in this view.</p>}
      <ul>
        {visible.map((t) => (
          <TaskItem key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
        ))}
      </ul>
    </main>
  );
}
