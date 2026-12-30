import type {PlaygroundTest} from "@/components/azshoyos/Program/AppWindow/apps/JsPlayground/tests";

export type OutputLine = {text: string, error?: boolean}

const PING_INTERVAL = 500
const MAX_MISSED_PINGS = 6
const MAX_LINES = 500
const MAX_LINE_LENGTH = 10000

const inspectSource = `(function inspect(v, parents = []) {
  if (typeof v === "string") return JSON.stringify(v)
  if (typeof v === "bigint") return v + "n"
  if (typeof v !== "object" || v === null || v instanceof Error || v instanceof Date || v instanceof RegExp) return String(v)
  if (parents.includes(v)) return "[Circular]"
  const show = (x) => inspect(x, [...parents, v])
  if (Array.isArray(v)) return "[" + Array.from(v, show).join(", ") + "]"
  if (v instanceof Set) return "Set {" + Array.from(v, show).join(", ") + "}"
  if (v instanceof Map) return "Map {" + Array.from(v, ([k, x]) => show(k) + " => " + show(x)).join(", ") + "}"
  return "{" + Object.entries(v).map(([k, x]) => k + ": " + show(x)).join(", ") + "}"
})`

const workerSource = `(() => {
const send = postMessage.bind(self)
const inspect = ${inspectSource}
const print = (error) => (...args) => send({text: args.map((v) => typeof v === "string" ? v : inspect(v)).join(" "), error})
console.log = console.info = console.debug = print(false)
console.warn = console.error = print(true)
self.addEventListener("unhandledrejection", (e) => print(true)("Uncaught", e.reason))
self.addEventListener("message", async (e) => {
  if (e.data.ping) return send({pong: true})
  const AsyncFunction = (async () => {}).constructor
  try { await new AsyncFunction(e.data.code)() } catch (error) { print(true)("Uncaught", error) }
})
})()`

const frameSource = `
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:">
<script>
const worker = new Worker(URL.createObjectURL(new Blob([${JSON.stringify(workerSource)}])))
worker.onmessage = (m) => parent.postMessage(m.data, "*")
worker.onerror = (m) => parent.postMessage({text: m.message, error: true}, "*")
onmessage = (e) => worker.postMessage(e.data)
</script>
`

export const runCode = (code: string, onOutput: (line: OutputLine) => void) => {
  const frame = document.createElement("iframe")
  frame.setAttribute("sandbox", "allow-scripts") // here important to not to add allow-same-origin as it would give a code an access to the site
  frame.style.display = "none"
  frame.srcdoc = frameSource
  let lines = 0
  let missedPings = 0

  const stop = (reason?: string) => {
    clearInterval(timer)
    window.removeEventListener("message", onMessage)
    frame.remove()
    if (reason) onOutput({text: `Stopped: ${reason}`, error: true})
  }
  const onMessage = (e: MessageEvent) => {
    if (e.source !== frame.contentWindow) return
    if (e.data?.pong && missedPings > 0) {
      missedPings = 0
      return
    }
    lines++
    if (lines > MAX_LINES) return stop(`the code printed more than ${MAX_LINES} lines.`)
    onOutput({text: String(e.data?.text).slice(0, MAX_LINE_LENGTH), error: !!e.data?.error})
  }
  const timer = setInterval(() => {
    if (missedPings >= MAX_MISSED_PINGS) return stop(`the code was stuck for ${MAX_MISSED_PINGS * PING_INTERVAL / 1000} seconds.`)
    missedPings++
    frame.contentWindow?.postMessage({ping: true}, "*")
  }, PING_INTERVAL)

  window.addEventListener("message", onMessage)
  frame.onload = () => frame.contentWindow?.postMessage({code}, "*")
  document.body.append(frame)
  return () => stop()
}

export const runTests = (code: string, tests: PlaygroundTest[], onOutput: (line: OutputLine) => void) => {
  const cases = tests.map(({call, expected}) => `[${JSON.stringify(call)}, () => ${call}, ${JSON.stringify(expected)}]`)
  return runCode(`${code}
;await (async (cases) => {
  const inspect = ${inspectSource}
  let passed = 0
  for (const [name, call, expected] of cases) {
    try {
      const result = inspect(await call())
      if (result === inspect(expected)) {
        passed++
        console.log("PASS " + name)
      } else console.error("FAIL " + name + ": expected " + inspect(expected) + ", got " + result)
    } catch (error) { console.error("FAIL " + name + ": " + error) }
  }
  console[passed === cases.length ? "log" : "error"](passed + "/" + cases.length + " tests passed")
})([${cases.join(", ")}])`, onOutput)
}
