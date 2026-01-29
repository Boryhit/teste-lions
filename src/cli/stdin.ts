import readline from "readline"
import { processOperations } from "../application/processOperations.js"

export function readStdin() {
  const rl = readline.createInterface({
    input: process.stdin,
    terminal: false
  })

  rl.on("line", (line) => {
    if (!line.trim()) return

    const operations = JSON.parse(line)
    const result = processOperations(operations)

    console.log(JSON.stringify(result))
  })
}
