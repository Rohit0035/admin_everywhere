import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  CSpinner,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilLockLocked, cilUser } from '@coreui/icons';
import { useDispatch } from 'react-redux';
import { LOGIN_SUCCESS } from '../../../store/authReducer'; // Your reducer
import loginLogo from '../../../assets/images/logo.png';
import { login } from '../../../api/authAPI';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const loginResponse = await login(email, password);
      if (loginResponse.isSuccess) {
        const staticUserData = {
          _id: "1",
          name: "Admin User",
          email: email,
        };
        // Store in localStorage
        localStorage.setItem("token", loginResponse.token);
        localStorage.setItem("user", JSON.stringify(staticUserData));
        // Dispatch to Redux
        dispatch({ type: LOGIN_SUCCESS, payload: staticUserData });

        navigate('/dashboard');
      } else {
        alert(loginResponse.error);
      }
    } catch (error) {
      alert('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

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
                    <p className="text-body-secondary allSubhead">
                      Sign In to your account
                    </p>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        type="text"
                        placeholder="Email"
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
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </CInputGroup>
                    {error && <p className="text-danger">{error}</p>}
                    <CButton type="submit" className="px-4 commonButton" disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <CSpinner size="sm" className="me-2" />
                          Logging in...
                        </>
                      ) : (
                        'Login'
                      )}
                    </CButton>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard
                className="text-white bg-primary py-5 loginImage"
                style={{ width: "30%" }}
              >
                <CCardBody className="text-center">
                  <div className="loginImage">
                    {/* <img src={loginLogo} alt="Login Logo" /> */}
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
