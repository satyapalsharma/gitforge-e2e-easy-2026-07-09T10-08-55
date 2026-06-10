export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class TaskModel {
  constructor(public task: Task) {}
  // Placeholder methods
}
