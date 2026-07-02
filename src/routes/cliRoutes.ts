import { CliController } from '../controllers/cliController';

/**
 * Maps command names to the corresponding controller method.
 * Each method expects an array of arguments (the part after the command name).
 */
export const cliRouteMap: Record<string, (args: string[]) => void> = {
  add: (args: string[]) => CliController.add(args),
  list: (args: string[]) => CliController.list(args),
  complete: (args: string[]) => CliController.complete(args),
  delete: (args: string[]) => CliController.delete(args),
  edit: (args: string[]) => CliController.edit(args),
  filter: (args: string[]) => CliController.filter(args),
};
