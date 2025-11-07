import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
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
import { viewDropCustomer } from "../../../api/dropserviceAPI";

const ViewDropCustomer = () => {
  const { id } = useParams(); // 👈 get dynamic id from route
  const [viewcustomer, setViewCustomer] = useState(null);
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
    if (id) {
      fetchViewoneData(id); // 👈 fetch again whenever id changes
    }
  }, [id]); // 👈 dependency is id

  if (loading) return <CSpinner color="primary" />;
  if (!viewcustomer) return <p>No customer found</p>;

  return (
    <>
      <CBreadcrumb>
        <CBreadcrumbItem href="#">Customer Drop-off Requests</CBreadcrumbItem>
        <CBreadcrumbItem active>View Customer</CBreadcrumbItem>
      </CBreadcrumb>

      <CCard>
        <CCardBody>
          <CCardHeader>Drop-off Service Customer Detail</CCardHeader>
          <CRow>
            <CCol md="6">
              <ul className="mt-4 p-0" style={{ listStyle: "none" }}>
                <li>
                  <b>Full Name :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.fullName}</span>
                </li>
                <li>
                  <b>Email :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.email}</span>
                </li>
                <li>
                  <b>Phone :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.phone}</span>
                </li>
                <li>
                  <b>Location :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.storageLocation}</span>
                </li>
                <li>
                  <b>Drop-off Date :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.dropoffDate}</span>
                </li>
                <li>
                  <b>Drop-off Time :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.dropoffTime}</span>
                </li>
              </ul>
            </CCol>

            <CCol md="6">
              <ul className="mt-4 p-0" style={{ listStyle: "none" }}>
                <li>
                  <b>Pickup Service :</b>
                  <span style={{ float: "right" }}>
                    {viewcustomer?.needPickupService ? "Yes" : "No"}
                  </span>
                </li>
                <li>
                  <b>Pickup Date :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.pickupDate}</span>
                </li>
                <li>
                  <b>Pickup Time :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.pickupTime}</span>
                </li>
                <li>
                  <b>No. Of Bags :</b>
                  <span style={{ float: "right" }}>{viewcustomer?.numberOfBags}</span>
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
                {Array.isArray(viewcustomer?.photo)
                  ? viewcustomer.photo.map((img, idx) => (
                      <CCol sm="2" md="3" lg="2" key={idx}>
                        <CImage
                          src={`http://localhost:4000/uploads/${img}`}
                          fluid
                          alt={`photo-${idx}`}
                          className="rounded shadow-sm"
                        />
                      </CCol>
                    ))
                  : viewcustomer?.photo && (
                      <CCol sm="2" md="3" lg="2">
                        <CImage
                          src={`http://localhost:4000/uploads/${viewcustomer.photo}`}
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

export default ViewDropCustomer;
