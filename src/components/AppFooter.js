import React from 'react'
import { CFooter } from '@coreui/react'

const AppFooter = () => {
  return (
    <CFooter className="px-4">
      <div>
        <a href="#" target="_blank" rel="noopener noreferrer" className="compLink">
          Admin everywhere
        </a>
        <span className="ms-1 compName">&copy; 2025-26 .</span>
      </div>
      <div className="ms-auto">
        <span className="me-1 compName">Powered by</span>
        <a href="#" target="_blank" rel="noopener noreferrer" className="compLink">
         everywhere
        </a>
      </div>
    </CFooter>
  )
}

export default React.memo(AppFooter)
