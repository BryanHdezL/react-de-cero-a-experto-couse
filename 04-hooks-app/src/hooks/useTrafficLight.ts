import { useEffect, useState } from 'react'

const colors = {
  red: 'bg-red-500 animate-pulse',
  yellow: 'bg-yellow-500 animate-pulse',
  green: 'bg-green-500 animate-pulse',
}

// type TrafficLightColor = 'red' | 'yellow' | 'green'
type TrafficLightColor = keyof typeof colors

export const useTrafficLight = () => {
  const [light, setLight] = useState<TrafficLightColor>('red')
  const [countDown, setCountDown] = useState(5)

  useEffect(() => {
    if (countDown === 0) return

    const intervalId = setInterval(() => {
      setCountDown(prev => prev - 1)
    }, 1000)

    return () => {
      clearInterval(intervalId)
    }
  }, [countDown])

  useEffect(() => {
    if (countDown > 0) return

    setCountDown(5)

    if (light === 'red') setLight('green')
    else if (light === 'yellow') setLight('red')
    else if (light === 'green') setLight('yellow')

    return
  }, [countDown, light])

  return {
    // Props
    countDown,
    light,
    colors,

    // Computed
    percentage: (countDown / 5) * 100,
    greenLight: light === 'green' ? colors[light] : 'bg-gray-500',
    redLight: light === 'red' ? colors[light] : 'bg-gray-500',
    yellowLight: light === 'yellow' ? colors[light] : 'bg-gray-500',

    // Methots
  }
}
