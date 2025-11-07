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
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilLockLocked, cilUser } from '@coreui/icons';
import { useDispatch } from 'react-redux';
import { LOGIN_SUCCESS } from '../../../store/authReducer'; // Your reducer
import loginLogo from '../../../assets/images/logo.png';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    // Fixed credentials (change as you want)
    const fixedEmail = "admin@xyz.com";
    const fixedPassword = "123456";

    if (email === fixedEmail && password === fixedPassword) {
      // Static user data
      const staticUserData = {
        _id: "123456",
        name: "Admin User",
        email: fixedEmail,
      };

      // Store in localStorage
      localStorage.setItem("token", "static-token");
      localStorage.setItem("user", JSON.stringify(staticUserData));

      // Dispatch to Redux
      dispatch({ type: LOGIN_SUCCESS, payload: { user: staticUserData } });

      // Navigate to dashboard
      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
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
                    <CButton type="submit" className="px-4 commonButton">
                      Login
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
