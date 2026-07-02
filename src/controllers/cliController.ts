import { TodoItemModel } from '../models/TodoItem';
import { TodoItem } from '../models/TodoItem';

// In-memory store for CLI operations (separate from HTTP controllers)
const items: TodoItem[] = [];

/**
 * Controller that handles CLI commands directly.
 * Each method receives the remaining arguments (after the command name)
 * and prints results / errors to the console.
 */
export class CliController {
  static add(args: string[]): void {
    const title = args[0];
    const newItem = TodoItemModel.create(title);
    items.push(newItem);
    console.log(`Added item: ${newItem.id} - "${newItem.title}"`);
  }

  static list(args: string[]): void {
    const filterParam = args[0] || 'all';
    let filtered: TodoItem[];
    switch (filterParam) {
      case 'active':
        filtered = items.filter((item) => !item.completed);
        break;
      case 'completed':
        filtered = items.filter((item) => item.completed);
        break;
      default:
        filtered = items;
    }

    if (filtered.length === 0) {
      console.log('No items to show.');
      return;
    }

    console.log('Items:');
    filtered.forEach((item) => {
      const status = item.completed ? '[x]' : '[ ]';
      console.log(`  ${status} ${item.id} - "${item.title}"`);
    });
  }

  static complete(args: string[]): void {
    const id = args[0];
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      console.error(`Item with id "${id}" not found.`);
      return;
    }
    items[index] = TodoItemModel.complete(items[index]);
    console.log(`Completed item: ${items[index].id} - "${items[index].title}"`);
  }

  static delete(args: string[]): void {
    const id = args[0];
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      console.error(`Item with id "${id}" not found.`);
      return;
    }
    const removed = items.splice(index, 1)[0];
    console.log(`Deleted item: ${removed.id} - "${removed.title}"`);
  }

  static edit(args: string[]): void {
    const [id, ...titleParts] = args;
    const newTitle = titleParts.join(' ');
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      console.error(`Item with id "${id}" not found.`);
      return;
    }
    items[index] = { ...items[index], title: newTitle };
    console.log(`Updated item: ${items[index].id} - "${items[index].title}"`);
  }

  static filter(args: string[]): void {
    // The filter command is an alias for list with an argument.
    const filterArg = args[0] || 'all';
    this.list([filterArg]);
  }
}
