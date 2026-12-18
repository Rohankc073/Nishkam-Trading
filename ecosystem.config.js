module.exports = {
  apps: [
    {
      name: "client",
      cwd: "./client",
      script: "npm",
      args: "run dev",
    },
    {
      name: "server",
      cwd: "./server",
      script: "app.js",
    },
  ],
};
