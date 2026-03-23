export interface User {
  id: number
  name: string
  location: string
  role: string
}

export const getUserAction = async (id: number) => {
  console.log('Función llamada')

  await new Promise(res => setTimeout(res, 2000))

  console.log('Función resolvió')

  return {
    id,
    name: 'Bryan Hernandez',
    location: 'Mexico City, Mexico',
    role: 'Software Engineer',
  }
}
