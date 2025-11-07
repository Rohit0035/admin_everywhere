import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import dashLogo from '../assets/images/logo.png';

import {
  CCloseButton,
  CSidebar,
  CSidebarBrand,
  CSidebarFooter,
  CSidebarHeader,
  CSidebarToggler,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'

import { AppSidebarNav } from './AppSidebarNav'

import { logo } from 'src/assets/brand/logo'
import { sygnet } from 'src/assets/brand/sygnet'

// sidebar nav config
import navigation from '../_nav'

const AppSidebar = () => {
  const dispatch = useDispatch()
  const unfoldable = useSelector((state) => state.sidebarShow.sidebarUnfoldable)
  const sidebarShow = useSelector((state) => state.sidebarShow.sidebarShow)
  // console.log('sidebarShow:', sidebarShow)
  return (
    <CSidebar
      className="border-end"
      colorScheme="light"
      position="fixed"
      unfoldable={unfoldable}
      visible={sidebarShow}
      onVisibleChange={(visible) => {
        dispatch({ type: 'set', sidebarShow: visible })
      }}
    >
      <CSidebarHeader className="border-bottom">
        <CSidebarBrand to="/" className="sidebarBrandName">
          {/* <CIcon customClassName="sidebar-brand-full" icon={dashLogo} height={32} />
          <CIcon customClassName="sidebar-brand-narrow" icon={dashLogo} height={32} /> */}
           <img src={dashLogo} alt="logo" className='dashImage' style={{width:'150px', height:'50px'}}/>
        {/* <span>Royal Motors</span> */}
        </CSidebarBrand>
        <CCloseButton
          className="d-lg-none"
          dark
          onClick={() => dispatch({ type: 'set', sidebarShow: false })}
        />
      </CSidebarHeader>
      <AppSidebarNav items={navigation} />
      {/* <CSidebarFooter className="border-top d-none d-lg-flex">
        <CSidebarToggler
          onClick={() => dispatch({ type: 'set', sidebarUnfoldable: !unfoldable })}
        />
      </CSidebarFooter> */}
    </CSidebar>
  )
}

export default React.memo(AppSidebar)
