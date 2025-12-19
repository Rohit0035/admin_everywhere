// src/App.js

import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { CSpinner, useColorModes } from '@coreui/react'
import NotFound from './components/custom/RoyalNotFound'; // Import the NotFound component
import './scss/style.scss';
import AutoLogout from './components/AutoLogout';
import './style.css';
// import AccountDeletionList from './views/pages/deleteaccount/AccountDeletionList';
// import SupportList from './views/pages/support/SupportList';

// Containers
const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'));

// Pages
const Login = React.lazy(() => import('./views/pages/login/Login'));
const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'));
const Customers = React.lazy(() => import('./views/pages/customers/Customers'))
const PickUpCustomer = React.lazy(() => import('./views/pages/pickup/PickUpCustomer'))
const DropCustomerList = React.lazy(() => import('./views/pages/dropservice/DropCustomerList'))
const ViewDropCustomer = React.lazy(() => import('./views/pages/dropservice/ViewDropCustomer'))
const ViewPickCustomer = React.lazy(() => import('./views/pages/pickup/ViewPickupCustomer'))


// Private Route
const PrivateRoute = React.lazy(() => import('./PrivateRoute'));

const App = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (token && user) {
      dispatch({ type: 'LOGIN_SUCCESS', payload: JSON.parse(user) });
    }
  }, [dispatch]);


  const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const storedTheme = useSelector((state) => state.theme)

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href.split('?')[1])
    const theme = urlParams.get('theme') && urlParams.get('theme').match(/^[A-Za-z0-9\s]+/)[0]

    if (theme) {
      setColorMode(theme)
    }
    //console.log(storedTheme);
    // if (isColorModeSet()) {
    //   return
    // }

    setColorMode('light')
  }, [])


  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="pt-3 text-center">
            <CSpinner color="primary" variant="grow" />
          </div>
        }
      >
        <AutoLogout />
        <Routes>
          <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
          <Route path="/" element={<PrivateRoute />}>
            <Route path="/" element={<DefaultLayout />}>
              {/* Define your other routes here */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/orders" element={<DropCustomerList />} />

              <Route path="/viewdropcustomer/:id" element={<ViewDropCustomer />} />
              <Route path="/viewpickupcustomer/:id" element={<ViewPickCustomer />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} /> {/* Catch-all route for 404 */}
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
