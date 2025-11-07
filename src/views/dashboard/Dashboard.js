import React from 'react'
import { CRow, CCol, CCard, CCardBody, CBreadcrumb, CBreadcrumbItem } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPeople, cilTruck, cilArrowThickBottom, cilDollar } from '@coreui/icons';
import AnalyticsBarChart from '../../components/AnalyticsBarChart ';


const widgets = [
  { title: 'Total Customers', value: '70K', color: 'primary', icon: cilPeople },
  { title: 'Pick Up Customer', value: '40K', color: 'success', icon: cilTruck },
  { title: 'Drop Customer', value: '30K', color: 'warning', icon: cilArrowThickBottom },
  { title: 'Total Earning', value: '$125K', color: 'danger', icon: cilDollar },
];


const Dashboard = () => {

  return (
    <>

      <CBreadcrumb>
        <CBreadcrumbItem href="#">Dashboard </CBreadcrumbItem>
        <CBreadcrumbItem active>Home</CBreadcrumbItem>
      </CBreadcrumb>
      <CRow>
        {widgets.map((item, index) => (
          <CCol sm={6} lg={3} key={index}>
            <CCard className="text-white bg-gradint">
              <CCardBody className="d-flex justify-content-between align-items-center">
                <div className="text-start">
                  <div className="fs-4 fw-bold">{item.value}</div>
                  <small>{item.title}</small>
                </div>
                <div>
                  <CIcon icon={item.icon} size="xl" />
                </div>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
      </CRow>

      <CRow>
        <CCol lg="12">
          <AnalyticsBarChart />
        </CCol>
      </CRow>
    </>
  )
}

export default Dashboard
