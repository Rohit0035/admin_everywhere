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
    name: 'Pick Up Customer',
    to: '/pickupcustomer',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Drop-off Customer',
    to: '/dropcustomer',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
  },
]

export default _nav
