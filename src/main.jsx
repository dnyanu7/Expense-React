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
import BeforeLogin from './BeforeLogin.jsx'


let router = createBrowserRouter(
  [
    {
      path:"/al",
      element:<AfterLoginWrapper />,
      children: [
        {
          path: "expenses",
          element: <Expense />
        },
        {
        path: "profile", // Route to Profile
        element: <Profile />
      },
       {
        path: "categories", // Route to Categories
        element: <ManageCategories />
      }

      ]
    },

    {
      path:"/",
      element:<BeforeLogin />,
      children: [
        {
          path: "/Login",
          element: <Login />
        },
        {
        path: "/Signup", 
        element: <SignUp />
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
