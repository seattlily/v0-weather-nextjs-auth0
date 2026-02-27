import { execSync } from "child_process"

try {
  const result = execSync("pnpm approve-builds", {
    cwd: "/vercel/share/v0-project",
    encoding: "utf-8",
    stdio: "pipe",
  })
  console.log(result)
} catch (e) {
  console.log("stdout:", e.stdout)
  console.log("stderr:", e.stderr)
}
