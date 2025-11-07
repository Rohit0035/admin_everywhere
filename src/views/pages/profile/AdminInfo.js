import React from 'react';
import { CCard, CCardBody, CCardHeader, CCardFooter, CRow, CCol, CAvatar, CButton, CLink } from '@coreui/react';
import { cilUser } from '@coreui/icons';
import { Link } from 'react-router-dom';

const AdminInfo = () => {
  const adminInfo = {
    name: "John Doe",
    email: "admin@example.com",
    phone: "+1 123 456 789",
    role: "Administrator",
    address: "123 Main St, New York, NY 10001",
  };

  return (
    <CRow className="justify-content-center">
      <CCol md={12}>
        <CCard>
          <CCardHeader>
            <h4> Profile</h4>
          </CCardHeader>
          <CCardBody>
            <CRow>
              <CCol md="4" className='text-center'>
                <img size="xl" src="/src/assets/images/avatars/8.avif" alt="Admin Avatar" icon={cilUser} width="80%" className='avatar-img rounded' />
              </CCol>
              <CCol md="8">
                <h4>{adminInfo.name}</h4>
                <p className="text-muted">{adminInfo.role}</p>
                <CRow className="mt-4">
                  <CCol xs={12} className="mt-2">
                    <strong>Email:</strong> {adminInfo.email}
                  </CCol>
                  <CCol xs={12} className="mt-2" >
                    <strong>Phone:</strong> {adminInfo.phone}
                  </CCol>
                  <CCol xs={12} className="mt-2">
                    <strong>Address:</strong> {adminInfo.address}
                  </CCol>
                </CRow>
              </CCol>
            </CRow>
          </CCardBody>
          <CCardFooter className="d-flex justify-content-end">
            {/* <CButton  color="info"></CButton> */}
            <Link color="info" className='btn btn-info text-white' to="/setting">Edit Profile</Link>
          </CCardFooter>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default AdminInfo;
