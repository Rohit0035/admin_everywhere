import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilLockLocked, cilUser } from '@coreui/icons';
import { useDispatch } from 'react-redux';
import { login } from '../../../api/authAPI'; // Adjust path to your authAPI file
import { LOGIN_SUCCESS } from '../../../store/authReducer'; // Ensure you have this action type defined
import loginLogo from '../../../assets/images/loginLogo.png';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password); // Make sure login function returns token

      if(user.status == true){
        localStorage.setItem('token', 'logged_in'); // Store token in localStorage
        localStorage.setItem('user', JSON.stringify(user.data));
        dispatch({ type: LOGIN_SUCCESS, payload: { user } }); // Dispatch LOGIN_SUCCESS action
        navigate('/dashboard'); // Redirect upon successful login
      }else{
        setError('Invalid email or password');
      }

    } catch (error) {
      setError('Invalid email or password'); // Handle login errors
    }
  };

  // const handleLogin = async (e) => {
  //   e.preventDefault();
  //   try {
  //     // Bypass the actual login call temporarily
  //     // const user = await login(email, password);

  //     console.log('Using static data for token and user');

  //     // Set static token and static user data
  //     const staticToken = 'your-static-token-here'; // Replace with your static token
  //     const staticUserData = {
  //       _id: '66d5b88fe77c428b336f3db6',
  //       name: 'Vijay',
  //       email: 'admin@kbtube.com',
  //       password: '$2a$10$ul3AeLjA2Ki4r/riRUw4G.WItpI8dg/vxtF5z8itRsyOHTjVSWtYu',
  //       date: '2024-09-02T13:07:27.414Z'
  //     }; // Replace with your static user data

  //     // Store static token and user data in localStorage
  //     localStorage.setItem('token', staticToken);
  //     localStorage.setItem('user', JSON.stringify(staticUserData));

  //     // Dispatch login success with static user data
  //     dispatch({ type: LOGIN_SUCCESS, payload: { user: staticUserData } });

  //     navigate('/dashboard'); // Redirect upon successful login

  //   } catch (error) {
  //     setError('Invalid email or password'); // Handle login errors
  //   }
  // };

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center logBody">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={9}>
            <CCardGroup className="logCardGroup">
              <CCard className="p-4">
                <CCardBody>
                  <CForm onSubmit={handleLogin}>
                    <h3 className="allHead">Login</h3>
                    <p className="text-body-secondary allSubhead">Sign In to your account</p>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        type="text"
                        placeholder="Email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </CInputGroup>
                    {error && <p className="text-danger">{error}</p>}
                    <CButton type="submit" className="px-4 commonButton">
                      Login
                    </CButton>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard className="text-white bg-primary py-5 loginImage" style={{ width: '44%' }}>
                <CCardBody className="text-center">
                  <div className="loginImage">
                    {/* <img src={loginLogo} alt="helo" /> */}
                  </div>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  );
};

export default Login;
