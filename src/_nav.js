import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cibWechat,
  cilAccountLogout,
  cilBell,
  cilCalculator,
  cilChartPie,
  cilChatBubble,
  cilCursor,
  cilDescription,
  cilDollar,
  cilDoubleQuoteSansRight,
  cilDrop,
  cilFile,
  cilGrid,
  cilList,
  cilNotes,
  cilPencil,
  cilPuzzle,
  cilSpeedometer,
  cilStar,
  cilUser,
  cilVideo,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Customers',
    to: '/customers',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Storage Orders',
    to: '/orders',
    icon: <CIcon icon={cilList} customClassName="nav-icon" />,
  },
]

export default _nav
