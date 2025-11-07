import React from 'react'

function RoyalMarque(props) {
  const currentYear = parseInt(props.year, 10)
  const addedYear = currentYear + 1

  const userData = props.userName
  return (
    <div className="marquee-container">
      <marquee className="marquee-text">
        You are logged in as{' '}
        <span className="marqueMainContent">
          {userData.id == 1 ? 'Royal Motors' : 'Manama Motors'} 
          {/* this line is written for getting userName if id=1 then it will royal motors otherwise it will show manama motors*/}
        </span>{' '}
        and current Financial Year is{' '}
        <span className="marqueMainContent">
          {currentYear}-{addedYear}
        </span>
      </marquee>
    </div>
  )
}

export default RoyalMarque
