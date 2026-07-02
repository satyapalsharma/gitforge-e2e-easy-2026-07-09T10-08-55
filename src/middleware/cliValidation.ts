import { CliCommand } from '../models/cliCommand';

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validate that the parsed command has the required arguments for each command.
 * Returns an object with `valid` and optional `error` message.
 */
export function validateCliCommand(command: CliCommand): ValidationResult {
  const { name, args } = command;

  switch (name) {
    case 'add':
      if (args.length < 1 || args[0].trim().length === 0) {
        return { valid: false, error: 'Usage: add <title>' };
      }
      return { valid: true };

    case 'list':
      if (args.length > 1) {
        return { valid: false, error: 'Usage: list [all|active|completed]' };
      }
      return { valid: true };

    case 'complete':
      if (args.length < 1 || args[0].trim().length === 0) {
        return { valid: false, error: 'Usage: complete <id>' };
      }
      return { valid: true };

    case 'delete':
      if (args.length < 1 || args[0].trim().length === 0) {
        return { valid: false, error: 'Usage: delete <id>' };
      }
      return { valid: true };

    case 'edit':
      if (args.length < 2 || args[0].trim().length === 0 || args[1].trim().length === 0) {
        return { valid: false, error: 'Usage: edit <id> <new title>' };
      }
      return { valid: true };

    case 'filter':
      if (args.length < 1 || !['all', 'active', 'completed'].includes(args[0])) {
        return { valid: false, error: 'Usage: filter <all|active|completed>' };
      }
      return { valid: true };

    default:
      return { valid: false, error: `Unknown command: "${name}". Available commands: add, list, complete, delete, edit, filter` };
  }
}
