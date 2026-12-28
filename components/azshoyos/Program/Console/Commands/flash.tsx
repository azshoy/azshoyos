import {Result} from "@/components/azshoyos/Program/Console/commandHandler";
import {Command} from "@/components/azshoyos/Program/Console/availableCommands";
import {ConsoleContext, Status} from "@/components/azshoyos/Program/Console";

const FLASH_TIMES = ["12.00", "16.00", "22.00", "14.00", "20.00"]
const START_DELAY = 2000
const INTERVAL = 3000

let flashing = false

export const flashCommand:Command = {
  argCount: [0, 0],
  help: "Find out yourself.",
  description: "Is the clock broken?",
  unlisted: false,
  run: (command: string, _args: string[], context:ConsoleContext):Result => {
    if (flashing) {
      return {exitCode: 1, output: [{s: "Something is already happening.", c: "error"}]}
    }
    flashing = true
    FLASH_TIMES.forEach((time, i) => {
      setTimeout(() => context.taskManager.setClockFlash(time), START_DELAY + i * INTERVAL)
    })
    setTimeout(() => {
      flashing = false
      context.taskManager.setClockFlash(null)
      context.setCommandStatus({t: Date.now(), status: Status.EXITED, exitCode: 0, command: command})
    }, START_DELAY + FLASH_TIMES.length * INTERVAL)
    return {status: Status.PENDING, output: [{s: "Pay attention. It might be somewhere on the screen."}]}
  },
  continue: (_command: string, _input:string[], _context:ConsoleContext):Result => {
    if (!flashing) return {exitCode: 0, output: []}
    return {status: Status.PENDING, output: [{s: "Wait for it to finish."}]}
  }
}
