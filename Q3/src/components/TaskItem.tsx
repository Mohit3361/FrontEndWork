import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li>
      <label className={task.done ? "done" : ""}>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        {task.title} ({task.subject})
      </label>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}
