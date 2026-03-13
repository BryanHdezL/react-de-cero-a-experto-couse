import { useState } from 'react'

export const useCounter = (initialValue: number = 1) => {
  const [counter, setCounter] = useState(initialValue)

  const increment = () => {
    setCounter(counter + 1)
  }

  const decrement = () => {
    if (counter > 1) setCounter(counter - 1)
  }

  return {
    // Props
    counter,

    // Computed

    // Methots
    increment,
    decrement,
  }
}
