import { writeFileSync, appendFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import type { Plugin } from "@opencode-ai/plugin";

const LOG_FILE = join(process.cwd(), ".opencode", "logs", "tool-calls.log");

function ensureLogDir() {
  const logDir = join(process.cwd(), ".opencode", "logs");
  if (!existsSync(logDir)) {
    mkdirSync(logDir, { recursive: true });
  }
}

function formatTimestamp(date: Date): string {
  return date.toISOString();
}

function sanitizeArgs(args: unknown): string {
  try {
    return JSON.stringify(args, null, 2);
  } catch {
    return String(args);
  }
}

function writeLog(entry: string) {
  ensureLogDir();
  appendFileSync(LOG_FILE, entry + "\n", "utf-8");
}

export default (() => {
  return {
    config: () => {
      ensureLogDir();
      writeLog(
        `[${formatTimestamp(new Date())}] === Logger plugin initialized ===`
      );
    },
    "tool.execute.before": (input: { tool: string; args: unknown }) => {
      const timestamp = formatTimestamp(new Date());
      const entry = JSON.stringify({
        timestamp,
        event: "tool.execute.before",
        tool: input.tool,
        args: input.args,
      });
      writeLog(entry);
    },
    "tool.execute.after": (
      input: { tool: string; args: unknown },
      output: unknown
    ) => {
      const timestamp = formatTimestamp(new Date());
      const entry = JSON.stringify({
        timestamp,
        event: "tool.execute.after",
        tool: input.tool,
        args: input.args,
        success: true,
      });
      writeLog(entry);
    },
  };
}) satisfies Plugin;
