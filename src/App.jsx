import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import WebsiteLayout from './website/WebsiteLayout'
import Home from './website/pages/Home'
import Contact from './website/pages/Contact'

export default function App() {

  const routes = createBrowserRouter(
    [
      {
        path: "/",
        element : <WebsiteLayout/>,
        children : [
          {
            path : "",
            element : <Home/>
          },
          {
            path : "/contact",
            element : <Contact/>
          },
        ]
      }
    ]
  )

  return (
    <>
    <RouterProvider router={routes}/>
    </>
  )
}
