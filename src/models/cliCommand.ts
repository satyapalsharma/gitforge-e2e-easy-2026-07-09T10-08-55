export interface CliCommand {
  name: string;
  args: string[];
}

/**
 * Parse raw command-line arguments (process.argv.slice(2)) into a CliCommand.
 * The first argument is the command name, the rest are its arguments.
 */
export function parseArgs(rawArgs: string[]): CliCommand {
  if (rawArgs.length === 0) {
    return { name: '', args: [] };
  }
  const [name, ...args] = rawArgs;
  return { name, args };
}
