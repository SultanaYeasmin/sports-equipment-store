import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layout from '../layout/Layout';
import ErrorPage from '../pages/ErrorPage';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import AddEquipment from '../pages/AddEquipment';
import Update from '../pages/Update';
import Details from '../pages/Details';
import MyEquipmentList from '../pages/MyEquipmentList';
import AllEquipment from '../pages/AllEquipment';
import PrivateRoute from './PrivateRoute';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: '/',
        element: <Home></Home>,
        loader: () => fetch('https://sports-store-server.vercel.app/equipments')
      },
      {
        path: '/login',
        element: <Login />
      },
      {
        path: '/register',
       
        element: <Register/>
      },
      {
        path: '/addEquipment',
        element: <PrivateRoute><AddEquipment /></PrivateRoute>
      },
      {
        path: '/allEquipment',
        element: <AllEquipment />,
        loader: () => fetch('https://sports-store-server.vercel.app/equipments')
      },
      {
        path: '/update/:id',
        element:<PrivateRoute><Update /></PrivateRoute>,
        
        loader: ({ params }) => fetch(`https://sports-store-server.vercel.app/equipments/${params.id}`)
      },

      {
        path: '/details/:id',
       
        element:<PrivateRoute><Details/></PrivateRoute>,
        loader: ({ params }) => fetch(`https://sports-store-server.vercel.app/equipments/${params.id}`)
      },
      {
        path: '/myEquipmentList',
        element: <PrivateRoute><MyEquipmentList/></PrivateRoute>,
        loader: () => fetch('https://sports-store-server.vercel.app/equipments')
      },

    ]




  }








])
export default router;