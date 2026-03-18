export interface ScrambleWordState {
  currentWord: string
  errorCounter: number
  guess: string
  isGameOver: boolean
  maxAllowErrors: number
  maxSkips: number
  points: number
  scrambledWord: string
  skipCounter: number
  totalWords: number
  words: string[]
}

export type ScrambleWordsAction =
  | { type: 'SET_GUESS'; payload: string }
  | { type: 'CHECK_ANSWER' }
  | { type: 'SKIP_WORD' }
  | { type: 'START_NEW_GAME'; payload: ScrambleWordState }

const GAME_WORDS = [
  'REACT',
  'JAVASCRIPT',
  'TYPESCRIPT',
  'HTML',
  'ANGULAR',
  'SOLID',
  'NODE',
  'VUEJS',
  'SVELTE',
  'EXPRESS',
  'MONGODB',
  'POSTGRES',
  'DOCKER',
  'KUBERNETES',
  'WEBPACK',
  'VITE',
  'TAILWIND',
]

// Esta función mezcla el arreglo para que siempre sea aleatorio
const shuffleArray = (array: string[]) => {
  return array.sort(() => Math.random() - 0.5)
}

// Esta función mezcla las letras de la palabra
const scrambleWord = (word: string = '') => {
  return word
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('')
}

export const getInicialState = (): ScrambleWordState => {
  const shuffleWords = shuffleArray([...GAME_WORDS])

  return {
    currentWord: shuffleWords[0],
    errorCounter: 0,
    guess: '',
    isGameOver: false,
    maxAllowErrors: 3,
    maxSkips: 3,
    points: 0,
    scrambledWord: scrambleWord(shuffleWords[0]),
    skipCounter: 0,
    totalWords: shuffleWords.length,
    words: shuffleWords,
  }
}

export const scrambleWordsUseReducer = (state: ScrambleWordState, action: ScrambleWordsAction): ScrambleWordState => {
  switch (action.type) {
    case 'SET_GUESS': {
      return {
        ...state,
        guess: action.payload.trim().toUpperCase(),
      }
    }

    case 'CHECK_ANSWER': {
      if (state.guess === state.currentWord) {
        const updatedWords = state.words.slice(1)

        return {
          ...state,
          points: state.points + 1,
          guess: '',
          words: updatedWords,
          currentWord: updatedWords[0],
          scrambledWord: scrambleWord(updatedWords[0]),
        }
      }

      return {
        ...state,
        guess: '',
        errorCounter: state.errorCounter + 1,
        isGameOver: state.errorCounter + 1 >= state.maxAllowErrors,
      }
    }

    case 'SKIP_WORD': {
      const updatedWords = state.words.slice(1)

      return {
        ...state,
        words: updatedWords,
        currentWord: updatedWords[0],
        scrambledWord: scrambleWord(updatedWords[0]),
        skipCounter: state.skipCounter + 1,
        guess: '',
      }
    }

    case 'START_NEW_GAME': {
      return action.payload
    }

    default: {
      return state
    }
  }
}
