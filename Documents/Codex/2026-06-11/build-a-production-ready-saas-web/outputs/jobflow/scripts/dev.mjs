import { spawn } from "node:child_process";

const commands = [
  ["web", "npm", ["run", "dev", "-w", "@jobflow/web"]],
  ["api", "npm", ["run", "dev", "-w", "@jobflow/api"]],
];

const children = commands.map(([name, command, args]) => {
  const child = spawn(command, args, {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: process.env,
  });

  child.on("exit", (code) => {
    if (code && code !== 0) {
      console.error(`${name} exited with code ${code}`);
      process.exitCode = code;
      children.forEach((processRef) => {
        if (processRef !== child) {
          processRef.kill();
        }
      });
    }
  });

  return child;
});

process.on("SIGINT", () => {
  children.forEach((child) => child.kill("SIGINT"));
});
