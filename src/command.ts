import { spawn } from "node:child_process"

export function runCommand(
  command: string,
  args: string[] = [],
): Promise<void> {
  return new Promise((resolve, reject) => {
    const spawned = spawn(command, args)

    spawned.stdout.on("data", (data) => {
      console.log(data.toString())
    })
    spawned.stderr.on("data", (data) => {
      console.log(`error: ${data}`)
    })

    spawned.on("error", (error) => {
      reject(new Error(`Could not run '${command}': ${error.message}`))
    })

    spawned.on("close", (code) => {
      if (code === 0) {
        resolve()
      } else {
        reject(
          new Error(
            `'${command} ${args.join(" ")}' failed with exit code ${code}`,
          ),
        )
      }
    })
  })
}
