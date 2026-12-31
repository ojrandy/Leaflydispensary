// pm2 start deploy/vps/ecosystem.config.cjs   (run from the project folder)
module.exports = {
  apps: [
    {
      name: "leaflydispensary",
      script: "node_modules/next/dist/bin/next",
      // Only Nginx may reach the app.
      args: "start -H 127.0.0.1 -p 3000",
      // One process: the rate limit is kept in memory.
      instances: 1,
      env: { NODE_ENV: "production" },
      max_memory_restart: "600M",
    },
  ],
};
