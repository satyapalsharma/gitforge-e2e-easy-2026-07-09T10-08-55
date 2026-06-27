import { TodoItem } from './models/TodoItem';

export class Stats {
  static totalTasks(items: TodoItem[]): number {
    return items.length;
  }

  static completedTasks(items: TodoItem[]): number {
    return items.filter(item => item.completed).length;
  }

  static pendingTasks(items: TodoItem[]): number {
    return items.filter(item => !item.completed).length;
  }

  static averageCompletionRate(items: TodoItem[]): number {
    if (items.length === 0) return 0;
    return this.completedTasks(items) / items.length;
  }
}
