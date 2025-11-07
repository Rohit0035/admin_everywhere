import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { LOGOUT } from '../store/authReducer';

const AutoLogout = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const logoutAfterHours = 8;
    const logoutAfterMillis = logoutAfterHours * 60 * 60 * 1000;

    const handleActivity = () => {
      localStorage.setItem('lastActivity', Date.now());
    };

    const handleLogout = () => {
      localStorage.clear(); // Clear local storage
      dispatch({ type: LOGOUT });
    };

    const checkInactivity = () => {
      const lastActivity = localStorage.getItem('lastActivity');
      if (lastActivity) {
        const currentTime = Date.now();
        if (currentTime - lastActivity >= logoutAfterMillis) {
          handleLogout();
        }
      }
    };

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('click', handleActivity);

    const intervalId = setInterval(checkInactivity, 1000);

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('click', handleActivity);
      clearInterval(intervalId);
    };
  }, [dispatch]);

  return null; // This component doesn't render anything
};

export default AutoLogout;
