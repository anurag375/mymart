import { createBrowserRouter, RouterProvider } from 'react-router'
import AuthLayout from '../app/layout/AuthLayout'
import LoginPage from '../features/Auth/ui/pages/LoginPage'
import RegisterPage from '../features/Auth/ui/pages/RegisterPage'
import MainLayout from '../app/layout/MainLayout'

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
        path: "/",
        element: <AuthLayout />,
        children: [
            {
                path: "",
                element: <LoginPage />,
            },
            {
                path: "register",
                element: <RegisterPage />,
            }
        ]
    },

  ])  
  return <RouterProvider router={router} />
}

export default AppRoutes
