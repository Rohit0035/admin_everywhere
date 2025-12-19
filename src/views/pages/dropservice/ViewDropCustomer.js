import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  CRow,
  CCol,
  CCard,
  CCardBody,
  CImage,
  CBreadcrumb,
  CBreadcrumbItem,
  CSpinner,
  CCardHeader,
  CButton,
  CBadge,
  CCardTitle,
} from "@coreui/react";
import CIcon from "@coreui/icons-react";
import {
  cilUser,
  cilEnvelopeClosed,
  cilPhone,
  cilLocationPin,
  cilCalendar,
  cilClock,
  cilBriefcase,
  cilNotes,
  cilArrowLeft,
} from "@coreui/icons";
import { viewDropCustomer } from "../../../api/dropserviceAPI";

const ViewDropCustomer = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [viewcustomer, setViewCustomer] = useState(location.state?.rowData || null);
  const [loading, setLoading] = useState(false);

  const fetchViewoneData = async (custId) => {
    try {
      setLoading(true);
      const response = await viewDropCustomer(custId);
      setViewCustomer(response || {});
    } catch (error) {
      console.error("Error fetching drop customer:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Only fetch from API if no data was passed via navigation
    if (!location.state?.rowData && id) {
      fetchViewoneData(id);
    }
  }, [id]);

  if (loading) return (
    <div className="text-center py-5">
      <CSpinner color="primary" />
      <p className="mt-2">Loading order details...</p>
    </div>
  );
  
  if (!viewcustomer) return (
    <div className="text-center py-5">
      <p className="text-muted">No order found</p>
      <CButton color="primary" onClick={() => navigate('/orders')}>
        Back to Orders
      </CButton>
    </div>
  );

  const STATUS_COLORS = {
    PENDING: "warning",
    REJECTED: "danger",
    ACCEPTED: "success",
    RECEIVED: "info",
    PICKUP_REQUESTED: "primary",
    COMPLETED: "secondary",
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <CBreadcrumb className="mb-0">
          <CBreadcrumbItem onClick={() => navigate('/orders')} style={{ cursor: 'pointer' }}>
            Orders
          </CBreadcrumbItem>
          <CBreadcrumbItem active>Order Details</CBreadcrumbItem>
        </CBreadcrumb>
        <CButton 
          color="light" 
          onClick={() => navigate('/orders')}
          className="d-flex align-items-center"
        >
          <CIcon icon={cilArrowLeft} className="me-2" />
          Back
        </CButton>
      </div>

      <CCard className="shadow-sm">
        <CCardHeader className="bg-light">
          <CRow className="align-items-center">
            <CCol>
              <CCardTitle className="mb-0 h4">Order Details</CCardTitle>
              <small className="text-muted">Order ID: {viewcustomer?.id}</small>
            </CCol>
            <CCol xs="auto">
              <CBadge 
                color={STATUS_COLORS[viewcustomer?.order_status] || "secondary"}
                size="lg"
                className="px-3 py-2"
              >
                {viewcustomer?.order_status || "PENDING"}
              </CBadge>
            </CCol>
          </CRow>
        </CCardHeader>
        <CCardBody>
          {/* Customer Information */}
          <CCard className="mb-3 border">
            <CCardHeader className="bg-white">
              <h6 className="mb-0">
                <CIcon icon={cilUser} className="me-2" />
                Customer Information
              </h6>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilUser} className="me-2 mt-1 text-primary" />
                    <div>
                      <small className="text-muted d-block">Full Name</small>
                      <strong>{viewcustomer?.name || "-"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilEnvelopeClosed} className="me-2 mt-1 text-primary" />
                    <div>
                      <small className="text-muted d-block">Email</small>
                      <strong>{viewcustomer?.email || "-"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilPhone} className="me-2 mt-1 text-primary" />
                    <div>
                      <small className="text-muted d-block">Phone</small>
                      <strong>{viewcustomer?.mobile_number || "-"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilLocationPin} className="me-2 mt-1 text-primary" />
                    <div>
                      <small className="text-muted d-block">Storage Location</small>
                      <strong>{viewcustomer?.storage_location || "-"}</strong>
                    </div>
                  </div>
                </CCol>
              </CRow>
            </CCardBody>
          </CCard>

          {/* Drop-off Details */}
          <CCard className="mb-3 border">
            <CCardHeader className="bg-white">
              <h6 className="mb-0">
                <CIcon icon={cilCalendar} className="me-2" />
                Drop-off Details
              </h6>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilCalendar} className="me-2 mt-1 text-success" />
                    <div>
                      <small className="text-muted d-block">Drop-off Date</small>
                      <strong>{viewcustomer?.drop_off_date || "-"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilClock} className="me-2 mt-1 text-success" />
                    <div>
                      <small className="text-muted d-block">Drop-off Time</small>
                      <strong>{viewcustomer?.drop_off_time || "-"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <div className="me-2 mt-1">
                      <CBadge color={viewcustomer?.is_drop_service_needed ? "success" : "secondary"}>
                        {viewcustomer?.is_drop_service_needed ? "✓" : "✗"}
                      </CBadge>
                    </div>
                    <div>
                      <small className="text-muted d-block">Drop Service Needed</small>
                      <strong>{viewcustomer?.is_drop_service_needed ? "Yes" : "No"}</strong>
                    </div>
                  </div>
                </CCol>
              </CRow>
            </CCardBody>
          </CCard>

          {/* Pickup Details */}
          <CCard className="mb-3 border">
            <CCardHeader className="bg-white">
              <h6 className="mb-0">
                <CIcon icon={cilBriefcase} className="me-2" />
                Pickup Details
              </h6>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <div className="me-2 mt-1">
                      <CBadge color={viewcustomer?.is_pickup_service_needed ? "success" : "secondary"}>
                        {viewcustomer?.is_pickup_service_needed ? "✓" : "✗"}
                      </CBadge>
                    </div>
                    <div>
                      <small className="text-muted d-block">Pickup Service Needed</small>
                      <strong>{viewcustomer?.is_pickup_service_needed ? "Yes" : "No"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilCalendar} className="me-2 mt-1 text-info" />
                    <div>
                      <small className="text-muted d-block">Pickup Date</small>
                      <strong>{viewcustomer?.pickup_date || "-"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilClock} className="me-2 mt-1 text-info" />
                    <div>
                      <small className="text-muted d-block">Pickup Time</small>
                      <strong>{viewcustomer?.pickup_time || "-"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilBriefcase} className="me-2 mt-1 text-warning" />
                    <div>
                      <small className="text-muted d-block">Number of Items</small>
                      <strong>{viewcustomer?.no_of_items || "-"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilBriefcase} className="me-2 mt-1 text-warning" />
                    <div>
                      <small className="text-muted d-block">Item Size</small>
                      <strong>{viewcustomer?.item_size || "-"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilCalendar} className="me-2 mt-1 text-secondary" />
                    <div>
                      <small className="text-muted d-block">Created At</small>
                      <strong>{viewcustomer?.created_at || "-"}</strong>
                    </div>
                  </div>
                </CCol>
                <CCol md="6" className="mb-3">
                  <div className="d-flex align-items-start">
                    <CIcon icon={cilCalendar} className="me-2 mt-1 text-secondary" />
                    <div>
                      <small className="text-muted d-block">Updated At</small>
                      <strong>{viewcustomer?.updated_at || "-"}</strong>
                    </div>
                  </div>
                </CCol>
              </CRow>
            </CCardBody>
          </CCard>

          {/* Additional Notes */}
          {viewcustomer?.additional_notes && (
            <CCard className="mb-3 border">
              <CCardHeader className="bg-white">
                <h6 className="mb-0">
                  <CIcon icon={cilNotes} className="me-2" />
                  Additional Notes
                </h6>
              </CCardHeader>
              <CCardBody>
                <p className="mb-0">{viewcustomer?.additional_notes}</p>
              </CCardBody>
            </CCard>
          )}

          {/* Photos */}
          {viewcustomer?.photo && (
            <CCard className="border">
              <CCardHeader className="bg-white">
                <h6 className="mb-0">
                  <CIcon icon={cilBriefcase} className="me-2" />
                  Bag/ID Photo
                </h6>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol xs="12" sm="6" md="4" lg="3">
                    <CImage
                      src={viewcustomer.photo}
                      fluid
                      alt="customer-photo"
                      className="rounded shadow-sm border"
                      style={{ maxHeight: "300px", objectFit: "cover" }}
                    />
                  </CCol>
                </CRow>
              </CCardBody>
            </CCard>
          )}
        </CCardBody>
      </CCard>
    </>
  );
};

export default ViewDropCustomer;
