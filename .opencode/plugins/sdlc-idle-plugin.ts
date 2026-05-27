import type { Plugin } from "@opencode-ai/plugin"

export default (async ({ client, project, directory, $ }) => {
  return {
    "event"(input) {
      if (input.event === "session.idle") {
        const artifacts = [".opencode/SPEC.md", ".opencode/PLAN.md", ".opencode/REVIEW.md"]
        const fs = require("fs")
        const path = require("path")

        const hasArtifact = artifacts.some(f => {
          try {
            const filePath = path.join(directory, f)
            return fs.existsSync(filePath) && fs.statSync(filePath).size > 0
          } catch {
            return false
          }
        })

        if (!hasArtifact) {
          client.emit("chat.message", {
            role: "assistant",
            content: "⚠️ Session ended without artifacts. Create at least one of: SPEC.md, PLAN.md, or REVIEW.md before finishing."
          })
        }
      }
    }
  }
}) satisfies Plugin
