import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SignIn from './pages/SignIn.tsx'
import SignUp from './pages/SignUp.tsx'
import Dashboard from './pages/Dashboard.tsx'
import AddProduct from './pages/AddProduct.tsx'
import EditProduct from './pages/EditProduct.tsx'
import ShowItems from './pages/ShowItems.tsx'
import ShowItemInfo from './pages/ShowItemInfo.tsx'
const router=createBrowserRouter([
    {path: '/',
      element: <SignIn />,
    },
    {
      path: '/signup',
      element: <SignUp/>,
    },
    {
      path: '/dashboard',
      element: <Dashboard />,
      children : [
        {
          path:"",
          element:<ShowItems/>
        },
        {
          path:"items/:id",
          element:<ShowItemInfo />
        },
        {
      path: 'add',
      element: <AddProduct />,
        },
        {
      path: 'edit/:id',
      element: <EditProduct />,
    }
      ]
    },
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
