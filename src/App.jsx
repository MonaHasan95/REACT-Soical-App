import { useState } from 'react'
import './App.css'
import Register from './Components/Register/Register';
import NotFound from './Components/NotFound/NotFound';
import Home from './Components/Home/Home';
import Layout from './Components/Layout/Layout';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './Components/Login/Login';
import { ContextProvider } from './Components/Context/Context';
import Profile from './Components/Profile/Profile';
import { PostContextProvider } from './Components/Context/PostContext';
import { Toaster } from 'react-hot-toast';

let route_mona = createBrowserRouter([
  {path : "", element: <Layout/>, children: [
    {index: true, element: <Home/>},
    {path: "register", element: <Register/>},
    {path: "login", element: <Login/>},
    {path: "profile", element: <Profile/>},
    {path: "*", element: <NotFound/>},
  ]}
]);

function App() {

  return (
    <>
          <ContextProvider>

            <PostContextProvider>

        <RouterProvider router={route_mona}></RouterProvider>
      </PostContextProvider>
      </ContextProvider>


    </>
  )
}

export default App