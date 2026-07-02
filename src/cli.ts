import { parseArgs, CliCommand } from './models/cliCommand';
import { validateCliCommand } from './middleware/cliValidation';
import { cliRouteMap } from './routes/cliRoutes';

export function runCLI(): void {
  const rawArgs = process.argv.slice(2);
  
  if (rawArgs.length === 0) {
    console.log(`Usage: cli <command> [args]
Commands:
  add <title>                  Add a new todo item
  list [all|active|completed]  List items with optional filter
  complete <id>                Mark item as completed
  delete <id>                  Delete an item
  edit <id> <new title>        Edit the title of an item
  filter <all|active|completed> Filter items (alias for list with filter)
`);
    process.exit(0);
  }

  const command: CliCommand = parseArgs(rawArgs);
  const validation = validateCliCommand(command);

  if (!validation.valid) {
    console.error(validation.error);
    process.exit(1);
  }

  const handler = cliRouteMap[command.name];
  if (!handler) {
    // This should never happen because validation already covered it,
    // but we keep it as a safeguard.
    console.error(`Unknown command: "${command.name}"`);
    process.exit(1);
  }

  handler(command.args);
}

// If the file is run directly, execute the CLI
if (require.main === module) {
  runCLI();
}
