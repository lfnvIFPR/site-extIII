import { useState } from 'react'
import './Counter.css'

type CounterProps = {
  step: number
  decrement?: boolean
}

export function Counter({ step, decrement = false }: CounterProps) {
  const [count, setCount] = useState(0)

  // Throw proposital
  if (step === 0) {
    throw new RangeError('Por qual razão serve um contador que não muda de valor?')
  }

  const delta = decrement ? -step : step

  return (<div style={{display: 'flex', flexDirection: 'column'}}>
    <h4>Contador interativo</h4>
    <button type="button" id="counterDemo" onClick={() => setCount((current) => current + delta)}>
      Valor atual: {count} ({delta > 0 ? '+' : ''}
      {delta})
    </button>
  </div>
  )
}