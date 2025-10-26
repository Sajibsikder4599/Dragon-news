import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from './assets/Layout/Layout.jsx';
import Home from './Pages/Home.jsx';
import Login from './Pages/Login.jsx';
import Rigister from './Pages/Rigister.jsx';
import Log from './Pages/Log.jsx';
import About from './Pages/About.jsx';
import Profile from './Pages/Profile.jsx';

import Private from './assets/Private.jsx/Private.jsx';
import Catagories from './Pages/Catagories.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/",
        element: <Home></Home>,
      },

      {
        path: "/signin",
        element: <Login />,
      },

      {
        path: "/signup",
        element: <Rigister></Rigister>,
      },

      {
        path: "/about",
        element: <About></About>,
      },

      {
        path: "/catagory/:id",
        element: <Catagories></Catagories>,
        loader: ()=>fetch('/news.json')
      },
    ],
  },
]);



createRoot(document.getElementById("root")).render(
  <StrictMode>
   
      <RouterProvider router={router} />,
    
  </StrictMode>
);
