import styles from "./app.module.css";
import programStyles from "@/components/azshoyos/Program/program.module.css";
import {KeyboardEvent, useEffect, useRef, useState} from "react";
import {OutputLine, runCode, runTests} from "@/components/azshoyos/Program/AppWindow/apps/JsPlayground/runCode";
import {tests} from "@/components/azshoyos/Program/AppWindow/apps/JsPlayground/tests";

const exampleCode = 
`// run this to see how tests work
function sum(numbers) {
  let summ = 0
  for(let i = 0; i < numbers.length; i++){
    summ += numbers[i]
  }
  return summ
}

console.log(sum([1, 2, 3]))`

const STORAGE_KEY = "jsPlaygroundCode"

const App = () => {
  const [code, setCode] = useState(() => localStorage.getItem(STORAGE_KEY) ?? exampleCode)
  const [output, setOutput] = useState<OutputLine[]>([])
  const stop = useRef<() => void>(null)

  useEffect(() => () => stop.current?.(), [])

  const edit = (newCode: string) => {
    localStorage.setItem(STORAGE_KEY, newCode)
    setCode(newCode)
  }

  const start = (withTests: boolean) => {
    stop.current?.()
    setOutput([])
    const onOutput = (line: OutputLine) => setOutput((prevState) => [...prevState, line])
    stop.current = withTests ? runTests(code, tests, onOutput) : runCode(code, onOutput)
  }

  const reset = () => {
    if (code !== exampleCode && !window.confirm("Replace your code with the example?")) return
    stop.current?.()
    localStorage.removeItem(STORAGE_KEY)
    setCode(exampleCode)
    setOutput([])
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      start(false)
    }
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault()
      const {value, selectionStart, selectionEnd} = e.currentTarget
      const selected = value.slice(selectionStart, selectionEnd)
      const multiline = selected.includes("\n")
      const text = multiline ? selected.replace(/^/gm, "  ") : "  "
      document.execCommand("insertText", false, text) 
      if (multiline) e.currentTarget.setSelectionRange(selectionStart, selectionStart + text.length)
    }
  }

  return (
    <div className={programStyles.document}>
      <div className={programStyles.toolbar}>
        <button className={`${programStyles.toolbarButton} ${styles.button}`} onClick={() => start(false)}>Run</button>
        <button className={`${programStyles.toolbarButton} ${styles.button}`} onClick={() => start(true)}>Test</button>
        <button className={`${programStyles.toolbarButton} ${styles.button}`} onClick={() => stop.current?.()}>Stop</button>
        <button className={`${programStyles.toolbarButton} ${styles.button}`} onClick={reset}>Reset</button>
      </div>
      <textarea className={`${programStyles.code} ${styles.editor}`} aria-label="JavaScript code" value={code} onChange={(e) => edit(e.target.value)} onKeyDown={onKeyDown} spellCheck={false} autoCapitalize="off" autoCorrect="off"/>
      <div className={`${programStyles.console} ${styles.output}`} role="log" aria-label="Output">
        {output.map((line, i) => <div key={i} className={`${programStyles.line} ${line.error ? programStyles.error : ""}`}>{line.text}</div>)}
      </div>
    </div>
  )
}

export const JsPlayground = {
  name: "JS playground",
  app: <App/>
}
