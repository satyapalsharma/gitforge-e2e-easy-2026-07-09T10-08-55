export interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
}

export class TodoItemModel {
  constructor(public item: TodoItem) {}

  // Placeholder methods
  static create(title: string): TodoItem {
    return {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };
  }

  static complete(item: TodoItem): TodoItem {
    return { ...item, completed: true };
  }

  static uncomplete(item: TodoItem): TodoItem {
    return { ...item, completed: false };
  }
}
