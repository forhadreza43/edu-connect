import concurrently from 'concurrently';
concurrently([
   {
      name: 'server',
      command: 'bun run dev',
      cwd: 'packages/server',
      prefixColor: 'green',
   },
   {
      command: 'bun run dev',
      name: 'client',
      cwd: 'packages/client',
      prefixColor: 'magenta',
   },
]);
