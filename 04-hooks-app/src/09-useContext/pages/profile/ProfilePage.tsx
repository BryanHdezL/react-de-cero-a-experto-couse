import { use } from 'react'
import { UserContext } from '@/09-useContext/context'
import { Button } from '@/components/ui/button'

export const ProfilePage = () => {
  const { user, logout } = use(UserContext)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-5">
      <h1 className="text-4xl font-bold">Perfil del usuario</h1>
      <hr />

      <pre className="w-[80%] overflow-x-auto">{JSON.stringify(user, null, 2)}</pre>

      <Button variant="destructive" onClick={logout}>
        Salir
      </Button>
    </div>
  )
}
