import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { HooksApp } from './HooksApp'
// import { TrafficLight } from './01-useState/TrafficLight'
// import { TrafficLightWithEffect } from './02-useEffect/TrafficLightWithEffect'
// import { TrafficLightWithHook } from './02-useEffect/TrafficLightWithHook'
// import { PokemonPage } from './03-examples/PokemonPage'
// import { FocusScreen } from './04-useRef/FocusScreen'
// import { TasksAppUseState } from './05-useReducer/TasksAppUseState'
// import { TasksAppUseReducer } from './05-useReducer/TasksAppUseReducer'
// import { ScrambleWordsUseState } from './05-useReducer/ScrambleWordsUseState'
import { ScrambleWordsUseReducer } from './05-useReducer/ScrambleWordsUseReducer'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <HooksApp /> */}
    {/* <TrafficLight /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <TrafficLightWithHook /> */}
    {/* <PokemonPage /> */}
    {/* <FocusScreen /> */}
    {/* <TasksAppUseState /> */}
    {/* <TasksAppUseReducer /> */}
    {/* <ScrambleWordsUseState /> */}
    <ScrambleWordsUseReducer />
  </StrictMode>
)
