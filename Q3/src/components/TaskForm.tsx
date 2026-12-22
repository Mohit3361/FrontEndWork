import { useState, type ChangeEvent, type FormEvent } from "react";
import type { NewTask } from "../types";

interface TaskFormProps { onAdd: (task: NewTask) => void }

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [form, setForm] = useState<NewTask>({ title: "", subject: "" });

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!form.title.trim() || !form.subject.trim()) return;
    onAdd(form);
    setForm({ title: "", subject: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" aria-label="Assignment title" placeholder="Assignment title" value={form.title} onChange={handleChange} />
      <input name="subject" aria-label="Subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
      <button>Add assignment</button>
    </form>
  );
}
