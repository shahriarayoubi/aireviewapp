import conccurrently from 'concurrently';

conccurrently(
   [
      {
         name: 'server',
         command: 'npm run dev',
         cwd: 'packages/server',
         prefixColor: 'blue',
      },
      {
         name: 'client',
         command: 'npm run dev',
         cwd: 'packages/client',
         prefixColor: 'green',
      },
   ],
   {
      prefix: 'name',
      killOthers: ['failure', 'success'],
      restartTries: 0,
   }
);
