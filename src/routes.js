import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const Customers = React.lazy(() => import('./views/pages/customers/Customers'))
const PickUpCustomer = React.lazy(() => import('./views/pages/pickup/PickUpCustomer'))
const DropCustomerList = React.lazy(() => import('./views/pages/dropservice/DropCustomerList'))
const ViewDropCustomer = React.lazy(() => import('./views/pages/dropservice/ViewDropCustomer'))
const ViewPickCustomer = React.lazy(() => import('./views/pages/pickup/ViewPickupCustomer'))


const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/customers', name: 'Customers', element: Customers },
  { path: '/orders', name: 'Orders', element: DropCustomerList },
  { path: '/viewdropcustomer/:id', name: 'View Order', element: ViewDropCustomer },
  { path: '/viewpickupcustomer/:id', name: 'View Customer', element: ViewPickCustomer },
]

export default routes
