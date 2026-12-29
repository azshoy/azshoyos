import styles from "./app.module.css";
import programStyles from "@/components/azshoyos/Program/program.module.css";
import {useEffect, useRef, useState} from "react";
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

let savedCode = exampleCode

const App = () => {
  const [code, setCode] = useState(savedCode)
  const [output, setOutput] = useState<OutputLine[]>([])
  const stop = useRef<() => void>(null)

  useEffect(() => () => stop.current?.(), [])

  const edit = (newCode: string) => {
    savedCode = newCode
    setCode(newCode)
  }

  const start = (withTests: boolean) => {
    stop.current?.()
    setOutput([])
    const onOutput = (line: OutputLine) => setOutput((prevState) => [...prevState, line])
    stop.current = withTests ? runTests(code, tests, onOutput) : runCode(code, onOutput)
  }

  return (
    <div className={programStyles.document}>
      <div className={programStyles.toolbar}>
        <button className={`${programStyles.toolbarButton} ${styles.button}`} onClick={() => start(false)}>Run</button>
        <button className={`${programStyles.toolbarButton} ${styles.button}`} onClick={() => start(true)}>Test</button>
        <button className={`${programStyles.toolbarButton} ${styles.button}`} onClick={() => stop.current?.()}>Stop</button>
      </div>
      <textarea className={`${programStyles.code} ${styles.editor}`} aria-label="JavaScript code" value={code} onChange={(e) => edit(e.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off"/>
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
