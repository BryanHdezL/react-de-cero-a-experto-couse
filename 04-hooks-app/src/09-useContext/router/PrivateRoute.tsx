import { use } from 'react'
import { UserContext } from '../context'
import { Navigate } from 'react-router'

interface Props {
  element: React.ReactNode
}

export const PrivateRoute = ({ element }: Props) => {
  const { authStatus } = use(UserContext)

  if (authStatus === 'checking') return <h1>Loading...</h1>

  if (authStatus === 'authenticated') return element

  return <Navigate to="/login" replace></Navigate>
}
