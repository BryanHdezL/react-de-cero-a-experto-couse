import { createBrowserRouter, Navigate } from 'react-router'
import { AboutPage, ProfilePage, LoginPage } from '@/09-useContext/pages'
import { PrivateRoute } from '@/09-useContext/router'

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AboutPage />,
  },
  {
    path: '/profile',
    // element: <ProfilePage />, // Página pública
    element: <PrivateRoute element={<ProfilePage />} />, // Página privada
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '*',
    element: <Navigate to={'/'} />,
  },
])
