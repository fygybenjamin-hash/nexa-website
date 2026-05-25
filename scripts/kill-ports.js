const { execSync } = require("child_process");

const ports = [3000, 3001, 3002, 3003];

for (const port of ports) {
  try {
    if (process.platform === "win32") {
      const out = execSync(
        `netstat -ano | findstr :${port}`,
        { encoding: "utf8", stdio: ["pipe", "pipe", "ignore"] }
      );
      const pids = new Set();
      for (const line of out.split("\n")) {
        const match = line.trim().match(/\s(\d+)\s*$/);
        if (match) pids.add(match[1]);
      }
      for (const pid of pids) {
        try {
          execSync(`taskkill /PID ${pid} /F`, { stdio: "ignore" });
          console.log(`Port ${port}: process ${pid} stopped`);
        } catch {
          /* ignore */
        }
      }
    }
  } catch {
    /* port free */
  }
}
