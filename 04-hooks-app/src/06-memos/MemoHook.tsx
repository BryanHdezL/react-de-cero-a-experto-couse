import { useCallback, useState } from 'react'
import { MyTitle } from './ui/MyTitle'
import { MySubtitle } from './ui/MySubtitle'

export const MemoHook = () => {
  const [title, setTitle] = useState('Hola')
  const [subtitle, setSubtitle] = useState('Mundo')

  const handleMyAPICall = useCallback(() => {
    console.log('Llamar a mi API -', subtitle)
  }, [subtitle])

  return (
    <div className="bg-gradient flex flex-col gap-4">
      <h1 className="text-2xl font-thin text-white">MemoApp</h1>

      <MyTitle title={title} />
      <MySubtitle subtitle={subtitle} callMyAPI={handleMyAPICall} />

      <button
        onClick={() => setTitle(`Hello ${new Date().getTime()}`)}
        className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
      >
        Cambiar título
      </button>
      <button
        onClick={() => setSubtitle('World')}
        className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
      >
        Cambiar subtítulo
      </button>
    </div>
  )
}
