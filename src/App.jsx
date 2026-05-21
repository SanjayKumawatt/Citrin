import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import Features from './Pages/Features'
import About from './Pages/About'
import HowItWorks from './Pages/HowItWorks'
import Contact from './Pages/Contact'
import PrivacyPolicy from './Pages/DataPolicy'
// import PrivacyPolicy from './Pages/PrivacyPolicy'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        }, 
        {
          path:"/features",
          element:<Features/>
        }, 
        {
          path:"/about",
          element:<About/>
        }, 
        {
          path:"/how-it-works",
          element:<HowItWorks/>
        }, 
        {
          path:"/contact",
          element:<Contact/>
        }, 
        
        {
          path:"/privacy-policy",
          element:<PrivacyPolicy/>
        }, 
        

      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App