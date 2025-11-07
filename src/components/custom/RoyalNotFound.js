import React from 'react';
import RoyalCard from './RoyalCard';
import RoyalCardBody from './RoyalCardBody';
import RoyalCardTitle from './RoyalCardTitle';
import RoyalCardText from './RoyalCardText';
import RoyalButton from './RoyalButton';
import { useNavigate } from 'react-router-dom'; // Import useNavigate instead of useHistory

const RoyalNotFound = () => {
  const navigate = useNavigate(); // Use useNavigate hook

  const goHome = () => {
    navigate('/');
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <RoyalCard className="text-center" style={{ maxWidth: '400px' }}>
        <RoyalCardBody>
          <RoyalCardTitle>404 - Page Not Found</RoyalCardTitle>
          <RoyalCardText>Sorry, the page you are looking for does not exist.</RoyalCardText>
          <RoyalButton onClick={goHome} className="comBtnRed comBtnStyle">
            Go to Home
          </RoyalButton>
        </RoyalCardBody>
      </RoyalCard>
    </div>
  );
};

export default RoyalNotFound;
