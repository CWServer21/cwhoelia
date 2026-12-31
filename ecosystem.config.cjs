/**
 * PM2 process for production. Secrets stay in .env.local, which Next.js loads
 * for both `next build` and `next start`.
 */
module.exports = {
  apps: [
    {
      name: 'cwhotelia-website',
      cwd: __dirname,
      // Run Next.js directly: through `npm start`, PM2 would only manage npm.
      script: 'node_modules/next/dist/bin/next',
      // Local only; Caddy is the public entry point.
      args: 'start -H 127.0.0.1 -p 3100',
      // Keep one instance: the CMS file store and page cache are not shared.
      exec_mode: 'fork',
      instances: 1,
      env: { NODE_ENV: 'production' },
      max_memory_restart: '700M',
      // Time for open requests to finish before PM2 kills the process.
      kill_timeout: 10000,
      // Wait longer between restarts if the app keeps crashing.
      exp_backoff_restart_delay: 200,
      time: true,
    },
  ],
};
