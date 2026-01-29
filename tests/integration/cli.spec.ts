import { describe, it, expect } from "vitest"
import { spawnSync } from "node:child_process"
import { resolve } from "node:path"

describe("CLI integration", () => {
  it("processes a full operation flow from stdin", () => {
    const cliPath = resolve(__dirname, "../../dist/index.js")

    const input = JSON.stringify([
      { type: "set-limit", amount: 1000 },
      { type: "purchase", amount: 200 },
      { type: "purchase", amount: 300 },
      { type: "payment", amount: 250 }
    ])

    const result = spawnSync(
      "node",
      [cliPath],
      {
        input,
        encoding: "utf-8"
      }
    )

    const output = result.stdout.trim()

    expect(JSON.parse(output)).toEqual([
      { principal: 0,   interest: 0, fees: 0, "available-limit": 1000 },
      { principal: 200, interest: 0, fees: 0, "available-limit": 800 },
      { principal: 500, interest: 0, fees: 0, "available-limit": 500 },
      { principal: 250, interest: 0, fees: 0, "available-limit": 750 }
    ])
  })
})
