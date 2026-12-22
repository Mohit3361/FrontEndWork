export interface Task { id: number; title: string; subject: string; done: boolean }
export type NewTask = Pick<Task, "title" | "subject">;
export type Filter = "all" | "pending" | "done";
