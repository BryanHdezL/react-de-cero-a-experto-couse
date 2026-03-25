import { use } from 'react'
import { Link } from 'react-router'
import { UserContext } from '@/09-useContext/context'
import { Button } from '@/components/ui/button'

export const AboutPage = () => {
  const { isAuthenticated, logout } = use(UserContext)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-5">
      <h1 className="text-4xl font-bold">Página sobre mi</h1>
      <hr />

      <div className="flex flex-col gap-2">
        {isAuthenticated && (
          <Link to="/profile" className="hover:text-blue-500 underline text-2xl">
            Perfil
          </Link>
        )}
        {isAuthenticated ? (
          <Button variant="destructive" onClick={logout}>
            Salir
          </Button>
        ) : (
          <Link to="/login" className="hover:text-blue-500 underline text-2xl">
            Iniciar sesión
          </Link>
        )}
      </div>
    </div>
  )
}
