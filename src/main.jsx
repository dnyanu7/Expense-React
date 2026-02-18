import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Login from './login.jsx'
import Profile from './Profile.jsx'
import Expense from './Expense.jsx'
import ManageCategories from './ManageCategories.jsx'
import SignUp from './Signup.jsx'
import AfterLoginWrapper from './AfterLoginWrapper.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'; 


let router = createBrowserRouter(
  [
    {
      path:"/",
      element:<AfterLoginWrapper />,
      children: [
        {
          path: "/expenses",
          element: <Expense />
        },
        {
        path: "/profile", // Route to Profile
        element: <Profile />
      },
       {
        path: "/categories", // Route to Categories
        element: <ManageCategories />
      }

      ]
    }
  ]
)



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} /> 
  </StrictMode>,
)
