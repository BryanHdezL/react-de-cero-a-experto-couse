import { useEffect, useState } from 'react'

interface Props {
  id: number
}

interface Pokemon {
  id: number
  name: string
  imageUrl: string
}

export const usePokemon = ({ id }: Props) => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const getPokemonById = async (id: number) => {
    setIsLoading(true)

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    const data = await response.json()

    setPokemon({
      id,
      name: data.name,
      imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    })

    setIsLoading(false)
  }

  useEffect(() => {
    getPokemonById(id)
  }, [id])

  return {
    // Props
    pokemon,
    isLoading,

    // Computed
    formatedId: id.toString().padStart(3, '0'),

    // Methots
  }
}
