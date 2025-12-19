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
import { cilTrash, cilViewQuilt } from "@coreui/icons";
import Swal from "sweetalert2";
import {
  getPickupCustomer,
  deletePickupCustomer,
} from "../../../api/pickupserviceAPI";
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
      const response = await getPickupCustomer();
      setData(response.data || []);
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
    { name: "Full Name", selector: (row) => row.fullName, sortable: true },
    { name: "Email", selector: (row) => row.email, sortable: true },
    { name: "Phone", selector: (row) => row.phone, sortable: true },
    {
      name: "Storage Location",
      selector: (row) => row.storageLocation,
      sortable: true,
    },
    { name: "Pickup Date", selector: (row) => row.pickupDate, sortable: true },
    { name: "Pickup Time", selector: (row) => row.pickupTime },
    {
      name: "Items",
      selector: (row) => row.numberOfItems || row.numberOfBags,
      sortable: true,
    },
    { name: "Notes", selector: (row) => row.additionalNotes },
    {
      name: "Bag/ID Photo",
      cell: (row) =>
        row.photo ? (
          <img
            src={row.photo || 'https://avatar.iran.liara.run/public/40'}
            alt="User Avatar"
            style={{ width: '40px', height: '40px', borderRadius: '50%' }}
          />
          // <CImage
          //   src={row.photo}
          //   width={80}
          //   height={50}
          //   alt="Bag/ID"
          //   style={{ objectFit: "cover", borderRadius: 4 }}
          // />
        ) : (
          "-"
        ),
    },
    {
      name: "Actions",
      cell: (row) => (
        <>
          <Link to={`/viewpickupcustomer/${row._id}`} className='me-2'>
            <FaEye size={25} color='#1b9e3e' />
          </Link>
          <CIcon
            icon={cilTrash}
            size="lg"
            style={{ cursor: "pointer", color: "red" }}
            onClick={() => handleDelete(row._id)}
          />

        </>

      ),
      button: true,
      ignoreRowClick: true,
      allowOverflow: true,
    },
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
        <CBreadcrumbItem active>Pick Up Customer</CBreadcrumbItem>
      </CBreadcrumb>

      <CCard>
        <CCardBody>
          <CRow className="mb-3">
            <CCol md={6}>
              <CFormInput
                type="text"
                placeholder="Search"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                style={{ width: "230px" }}
              />
            </CCol>
            <CCol md={6} className="text-end">
              <CSVLink
                data={filteredData}
                filename="pickup_customers.csv"
                style={{ textDecoration: "none" }}
              >
                <CButton color="primary">Export CSV</CButton>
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
