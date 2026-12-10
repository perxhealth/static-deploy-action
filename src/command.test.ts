import { runCommand } from "./command"

describe("runCommand", () => {
  it("resolves when the command exits with code 0", async () => {
    await expect(
      runCommand("node", ["-e", "process.exit(0)"]),
    ).resolves.toBeUndefined()
  })

  it("rejects with an Error when the command exits with a non-zero code", async () => {
    await expect(
      runCommand("node", ["-e", "process.exit(254)"]),
    ).rejects.toThrow("failed with exit code 254")
  })

  it("rejects with an Error when the command does not exist", async () => {
    await expect(runCommand("command-that-does-not-exist")).rejects.toThrow(
      "Could not run 'command-that-does-not-exist'",
    )
  })
})
