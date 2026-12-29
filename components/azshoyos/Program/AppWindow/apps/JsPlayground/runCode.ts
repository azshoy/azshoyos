import type {PlaygroundTest} from "@/components/azshoyos/Program/AppWindow/apps/JsPlayground/tests";

export type OutputLine = {text: string, error?: boolean}

const TIME_LIMIT = 3000
const MAX_LINES = 500

const workerSource = `
const send = postMessage.bind(self)
let lines = 0
const format = (v) => {
  if (typeof v === "string") return v
  if (v instanceof Error || typeof v !== "object") return String(v)
  try { return JSON.stringify(v, null, 2) } catch { return String(v) }
}
const print = (error) => (...args) => {
  lines++
  if (lines <= ${MAX_LINES}) send({text: args.map(format).join(" "), error})
  if (lines === ${MAX_LINES} + 1) send({text: "Too much output, the rest is hidden.", error: true})
}
console.log = console.info = console.debug = print(false)
console.warn = console.error = print(true)
self.onunhandledrejection = (e) => print(true)("Uncaught", e.reason)
self.onmessage = async (e) => {
  const AsyncFunction = (async () => {}).constructor
  try { await new AsyncFunction(e.data)() } catch (error) { print(true)("Uncaught", error) }
  send({done: true})
}
`

const frameSource = `
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:">
<script>
onmessage = (e) => {
  const worker = new Worker(URL.createObjectURL(new Blob([${JSON.stringify(workerSource)}])))
  worker.onmessage = (m) => parent.postMessage(m.data, "*")
  worker.onerror = (m) => parent.postMessage({text: m.message, error: true}, "*")
  worker.postMessage(e.data)
}
</script>
`

export const runCode = (code: string, onOutput: (line: OutputLine) => void) => {
  const frame = document.createElement("iframe")
  frame.setAttribute("sandbox", "allow-scripts") // here important to not to add allow-same-origin as it would give a code an access to the site
  frame.style.display = "none"
  frame.srcdoc = frameSource

  const onMessage = (e: MessageEvent) => {
    if (e.source !== frame.contentWindow) return
    if (e.data.done) clearTimeout(timer)
    else onOutput({text: String(e.data.text), error: !!e.data.error})
  }
  const stop = () => {
    clearTimeout(timer)
    window.removeEventListener("message", onMessage)
    frame.remove()
  }
  const timer = setTimeout(() => {
    stop()
    onOutput({text: `Stopped: the code ran for more than ${TIME_LIMIT / 1000} seconds.`, error: true})
  }, TIME_LIMIT)

  window.addEventListener("message", onMessage)
  frame.onload = () => frame.contentWindow?.postMessage(code, "*")
  document.body.append(frame)
  return stop
}

export const runTests = (code: string, tests: PlaygroundTest[], onOutput: (line: OutputLine) => void) => {
  const cases = tests.map(({call, expected}) => `[${JSON.stringify(call)}, () => ${call}, ${JSON.stringify(expected)}]`)
  return runCode(`${code}
;await (async (cases) => {
  let passed = 0
  for (const [name, call, expected] of cases) {
    try {
      const result = JSON.stringify(await call())
      if (result === JSON.stringify(expected)) {
        passed++
        console.log("PASS " + name)
      } else console.error("FAIL " + name + ": expected " + JSON.stringify(expected) + ", got " + result)
    } catch (error) { console.error("FAIL " + name + ": " + error) }
  }
  console[passed === cases.length ? "log" : "error"](passed + "/" + cases.length + " tests passed")
})([${cases.join(", ")}])`, onOutput)
}
