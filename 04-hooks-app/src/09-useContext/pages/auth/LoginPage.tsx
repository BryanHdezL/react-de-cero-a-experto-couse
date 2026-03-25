import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { UserContext } from '@/09-useContext/context'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

export const LoginPage = () => {
  const { login } = useContext(UserContext)
  const [userId, setUserId] = useState('')
  const navigation = useNavigate()

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const result = login(+userId)

    if (!result) {
      toast.error('Usuario no encontrado')

      return
    }

    toast.success('Usuario encontrado')
    navigation('/profile')
  }

  return (
    <div className="flex flex-col items-center  justify-center min-h-screen gap-5">
      <h1 className="text-4xl font-bold">Iniciar sesión</h1>
      <hr />

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 my-10">
        <Input
          placeholder="ID del usuario"
          type="number"
          value={userId}
          onChange={event => setUserId(event.target.value)}
        />
        <Button type="submit">Login</Button>
        <Link to={'/about'}>
          <Button variant="ghost">Volver a la página principal</Button>
        </Link>
      </form>
    </div>
  )
}
