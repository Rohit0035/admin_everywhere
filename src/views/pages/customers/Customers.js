// File: StorageRequests.js

import React, { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { CSVLink } from "react-csv";
import {
  CRow,
  CCol,
  CFormInput,
  CButton,
  CCard,
  CCardBody,
  CBreadcrumb,
  CBreadcrumbItem,
  CSpinner,
  CImage,
} from "@coreui/react";
import CIcon from "@coreui/icons-react";
import { cilTrash, cilViewQuilt, cilCloudDownload } from "@coreui/icons";
import Swal from "sweetalert2";
import {
  getCustomers
} from "../../../api/customerAPI";
import { Link } from "react-router-dom";
import { FaEye } from "react-icons/fa";

const PickUpCustomer = () => {
  const [data, setData] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Fetch data from API
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await getCustomers();
      setData(response || []);
    } catch (error) {
      console.error("❌ Error fetching pickup customers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Handle Delete with SweetAlert
  const handleDelete = async (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deletePickupCustomer(_id);
          Swal.fire("Deleted!", "The record has been deleted.", "success");
          fetchData(); // refresh after delete
        } catch (error) {
          Swal.fire("Error!", "Failed to delete the record.", "error");
        }
      }
    });
  };

  const columns = [
    {
      name: "S.No",
      selector: (row, index) => index + 1,
      width: "70px",
      sortable: false,
    },
    { name: "ID", selector: (row) => row.id, width: "70px", sortable: true, },
    { name: "Full Name", selector: (row) => row.name, width: "180px",sortable: true },
    { name: "Email", selector: (row) => row.email, width: "250px", sortable: true },
    { name: "Mobile No", selector: (row) => row.mobile_number, sortable: true },
    { name: "Created At", selector: (row) => row.created_at, sortable: true },
    { name: "Updated At", selector: (row) => row.updated_at, sortable: true },
  ];

  // ✅ Apply search filter
  const filteredData = data.filter((item) =>
    Object.values(item).some((val) =>
      String(val).toLowerCase().includes(filterText.toLowerCase())
    )
  );

  return (
    <>
      <CBreadcrumb>
        <CBreadcrumbItem href="#">Dashboard</CBreadcrumbItem>
        <CBreadcrumbItem active>Our Customers</CBreadcrumbItem>
      </CBreadcrumb>

      <CCard>
        <CCardBody>
          <CRow className="mb-3 g-3 align-items-center">
            <CCol xs={12} sm={6} md={8}>
              <CFormInput
                type="text"
                placeholder="Search by name, email, mobile..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
              />
            </CCol>
            <CCol xs={12} sm={6} md={4} className="text-sm-end">
              <CSVLink
                data={filteredData}
                filename="customers.csv"
                style={{ textDecoration: "none" }}
              >
                <CButton color="primary" className="w-100 w-sm-auto">
                  <CIcon icon={cilCloudDownload} className="me-2" />
                  Export CSV
                </CButton>
              </CSVLink>
            </CCol>
          </CRow>

          {loading ? (
            <div className="text-center my-5">
              <CSpinner color="primary" />
              <p className="mt-2">Loading customers...</p>
            </div>
          ) : (
            <DataTable
              columns={columns}
              data={filteredData}
              pagination
              highlightOnHover
              striped
              responsive
              persistTableHead
            />
          )}
        </CCardBody>
      </CCard>
    </>
  );
};

export default PickUpCustomer;
