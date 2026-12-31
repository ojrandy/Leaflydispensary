// Startup file for cPanel "Setup Node.js App". It runs the standalone Next.js server.
process.env.NODE_ENV = "production";
// Linux sets HOSTNAME to the machine's name, which the server would try to bind to.
process.env.HOSTNAME = "127.0.0.1";
// eslint-disable-next-line @typescript-eslint/no-require-imports -- cPanel loads this as plain CommonJS
require("./site/server.js");
