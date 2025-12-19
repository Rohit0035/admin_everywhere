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
} from "@coreui/react";
import { viewPickupCustomer } from "../../../api/pickupserviceAPI";

const ViewPickupCustomer = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [viewcustomer, setViewCustomer] = useState(location.state?.rowData || null);
  const [loading, setLoading] = useState(false);

  const fetchViewoneData = async (custId) => {
    try {
      setLoading(true);
      const response = await viewPickupCustomer(custId);
      setViewCustomer(response || {});
    } catch (error) {
      console.error("Error fetching pickup customer:", error);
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

  if (loading) return <CSpinner color="primary" />;
  if (!viewcustomer) return <p>No customer found</p>;

  return (
    <>
      <CBreadcrumb>
        <CBreadcrumbItem onClick={() => navigate('/customers')} style={{ cursor: 'pointer' }}>
          Our Customer Requests
        </CBreadcrumbItem>
        <CBreadcrumbItem active>View Customer</CBreadcrumbItem>
      </CBreadcrumb>

      <CCard>
        <CCardBody>
          <CCardHeader>Pick Up Customer Detail</CCardHeader>
          <CRow>
            <CCol md="6">
              <ul className="mt-4 p-0" style={{ listStyle: "none" }}>
                <li>
                  <b>Full Name :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.name || viewcustomer?.fullName}</span>
                </li>
                <li>
                  <b>Email :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.email}</span>
                </li>
                <li>
                  <b>Phone :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.mobile_number || viewcustomer?.phone}</span>
                </li>
                <li>
                  <b>Location :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.storage_location || viewcustomer?.storageLocation}</span>
                </li>
                <li>
                  <b>Pickup Service :</b>
                  <span style={{ float: "right" }}>
                    {viewcustomer?.is_pickup_service_needed || viewcustomer?.needPickupService ? "Yes" : "No"}
                  </span>
                </li>
              </ul>
            </CCol>

            <CCol md="6">
              <ul className="mt-4 p-0" style={{ listStyle: "none" }}>
                <li>
                  <b>Pickup Date :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.pickup_date || viewcustomer?.pickupDate}</span>
                </li>
                <li>
                  <b>Pickup Time :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.pickup_time || viewcustomer?.pickupTime}</span>
                </li>
                <li>
                  <b>No. Of Bags :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.no_of_items || viewcustomer?.numberOfBags}</span>
                </li>
                <li>
                  <b>Bags Size :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.bagSize}</span>
                </li>
                <li>
                  <b>Additional Notes :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.additionalNotes}</span>
                </li>
              </ul>
            </CCol>

            {/* Photos */}
            <CCol md="12" className="mt-3">
              <b>Photos :</b>
              <CRow>
                {viewcustomer?.photo && (
                  <CCol sm="2" md="3" lg="2">
                    <CImage
                      src={viewcustomer.photo}
                      fluid
                      alt="customer-photo"
                      className="rounded shadow-sm"
                    />
                  </CCol>
                )}
              </CRow>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>
    </>
  );
};

export default ViewPickupCustomer;
