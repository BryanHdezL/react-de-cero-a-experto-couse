import { RouterProvider } from 'react-router/dom'
import { appRouter } from './router/app.router'
import { UserContextProvider } from '@/09-useContext/context'

export const ProffessionalApp = () => {
  return (
    <UserContextProvider>
      <div className="bg-gradient">
        <RouterProvider router={appRouter} />
      </div>
    </UserContextProvider>
  )
}
