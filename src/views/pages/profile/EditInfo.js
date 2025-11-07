import React, { useState, useEffect } from 'react';
import {
  CFormInput,
  CButton,
  CCard,
  CCardBody,
  CForm,
  CRow,
  CCol,
  CCardHeader,
} from '@coreui/react';
import Swal from 'sweetalert2';
import { useSelector } from 'react-redux'
import { updateProfile } from '../../../api/profileApi';

const EditInfo = () => {
  const getUserData = useSelector((state) => state.auth.user);

  const [formData, setFormData] = useState({
    name: getUserData.name,
    email: getUserData.email,
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log('Form data being submitted:', formData);

    // Create a copy of formData to avoid directly mutating the state
    const formDataToSubmit = { ...formData };

    // Remove the password field if it's empty
    if (!formDataToSubmit.password) {
        delete formDataToSubmit.password;
    }

    try {
      console.log(formDataToSubmit)
      const response = await updateProfile(getUserData._id,formDataToSubmit);
      console.log('API response:', response);
      Swal.fire('Success', response.data.message, 'success');
    } catch (error) {
      console.log('API error:', error.response || error.message);
      Swal.fire('Error', 'Failed to update profile', 'error');
    }
  };

  return (
    <>
      <CCard className="mt-3 mb-3">
        <CCardHeader>
          <h4>Edit Profile</h4>
        </CCardHeader>
        <CCardBody>
          <CForm onSubmit={handleSubmit}>
            <CRow className="mb-3">
              <CCol md="6" className="mb-3">
                <CFormInput
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </CCol>
              <CCol md="6" className="mb-3">
                <CFormInput
                  label="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </CCol>
              <CCol md="6" className="mb-3">
                <CFormInput
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter new password if you want to change"
                />
              </CCol>
            </CRow>
            <CButton color="info" type="submit" className="text-white">
              Submit
            </CButton>
          </CForm>
        </CCardBody>
      </CCard>
    </>
  );
};

export default EditInfo;
