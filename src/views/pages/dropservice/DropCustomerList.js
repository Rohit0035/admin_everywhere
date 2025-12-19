// File: DropCustomerList.js

import React, { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { CSVLink } from "react-csv";
import {
  CContainer,
  CRow,
  CCol,
  CFormInput,
  CFormSelect,
  CButton,
  CCard,
  CCardBody,
  CImage,
  CBreadcrumb,
  CBreadcrumbItem,
  CSpinner,
} from "@coreui/react";
import CIcon from "@coreui/icons-react";
import { cilPencil, cilTrash, cilCloudDownload } from "@coreui/icons";
import Swal from "sweetalert2";
import { getDropCustomer, deleteDropCustomer, updateStatus } from "../../../api/dropserviceAPI";
import { Link, useNavigate } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import StatusChangeModal from "./StatusChangeModal";

const STATUS_COLORS = {
  PENDING:"warning",
  REJECTED: "danger",
  ACCEPTED: "success",
  RECEIVED: "info",
  PICKUP_REQUESTED: "primary",
  COMPLETED: "secondary",
};

const DropCustomerList = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("PENDING");
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const [statusModal, setStatusModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  // Fetch data from API
  const fetchData = async () => {
    try {
      setLoading(true);
      const reqBody = statusFilter === "ALL" ? {} : { order_status: statusFilter };
      const response = await getDropCustomer(reqBody);
      setData(response.data || []);
    } catch (error) {
      console.error("Error fetching drop customers:", error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchData();
  }, [statusFilter]);

  // Handle Delete with SweetAlert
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
          alert("Delete is not supported yet")
          // await deleteDropCustomer(_id);
          Swal.fire("Deleted!", "The record has been deleted.", "success");
        } catch (error) {
          Swal.fire("Error!", "Failed to delete the record.", "error");
        }
      }
    });
  };

  const handleStatusChange = async (status) => {
    setIsUpdatingStatus(true);
    try {
      const reqBody = {
        "orderId": selectedRow.id,
        "newStatus": status.toUpperCase()
      };
      const response = await updateStatus(reqBody);
      if(response.isUpdated) {
        Swal.fire("Success!", "Status updated to " + status.toUpperCase(), "success");
        // Refresh the orders list
        await fetchData();
      } else {
        throw Error()
      }

    } catch (error) {
      console.error("Error updating status:", error);
      Swal.fire("Error!", "Failed to update status.", "error");
    } finally {
      setIsUpdatingStatus(false);
      setStatusModal(false);
    }
  };

  const columns = [
    {
      name: "S.No",
      selector: (row, index) => index + 1,
      width: "70px",
      sortable: false,
    },
    {
      name: "Status",
      width: "150px",
      cell: (row) => (
        <CButton
          size="md"
          className="text-white st-sta-btn"
          color={STATUS_COLORS[row.order_status || "PENDING"]}
          onClick={() => {
            setSelectedRow(row);
            setStatusModal(true);
          }}
        >
         {(row.order_status || "PENDING").toUpperCase()}
        </CButton>
      ),
      ignoreRowClick: true,
      button: true,
    },
    {
      name: "Actions",
      cell: (row) => (
        <>
          <FaEye 
            size={25} 
            color='#1b9e3e' 
            style={{ cursor: 'pointer' }}
            className='me-2'
            onClick={() => navigate(`/viewdropcustomer/${row.id || row._id}`, { state: { rowData: row } })}
          />
          <CIcon
            icon={cilTrash}
            size="lg"
            style={{ cursor: "pointer", color: "red" }}
            onClick={() => handleDelete(row._id || row.id)}
          />
        </>

      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
    { name: "Order Id", selector: (row) => row.id, sortable: true },
    { name: "Full Name", selector: (row) => row.name, sortable: true },
    { name: "Email", selector: (row) => row.email },
    { name: "Phone", selector: (row) => row.mobile_number },
    { name: "Storage Location", selector: (row) => row.storage_location },
    { name: "Drop-off Date", selector: (row) => row.drop_off_date },
    { name: "Drop-off Time", selector: (row) => row.drop_off_time },
    { name: "Pickup Date", selector: (row) => row.pickup_date },
    { name: "Pickup Time", selector: (row) => row.pickup_time },
    { name: "Item Count", selector: (row) => row.no_of_items },
    { name: "Item Size", selector: (row) => row.item_size },
    { name: "Pickup Service", selector: (row) => row.is_pickup_service_needed ? 'Yes' : 'No' },
    { name: "Drop Service", selector: (row) => row.is_drop_service_needed ? 'Yes' : 'No' },
    { name: "Created At", selector: (row) => row.created_at },
    { name: "Updated At", selector: (row) => row.updated_at },
    { name: "Notes", selector: (row) => row.additional_notes },
    {
      name: "Bag/ID Photo",
      cell: (row) =>
        row.photo ? (
          <CImage
            src={row.photo}
            width={80}
            height={50}
            alt="Bag/ID"
            style={{ objectFit: "cover", borderRadius: 4 }}
          />
        ) : (
          "-"
        ),
    },
  ];

  const filteredData = data.filter((item) =>
    Object.values(item).some((val) =>
      String(val).toLowerCase().includes(filterText.toLowerCase())
    )
  );

  return (
    <>
      <CBreadcrumb>
        <CBreadcrumbItem href="#">Dashboard</CBreadcrumbItem>
        <CBreadcrumbItem active>Customer Requests</CBreadcrumbItem>
      </CBreadcrumb>

      <CCard>
        <CCardBody>
          <CRow className="mb-3 g-3 align-items-center">
            <CCol xs={12} md={3}>
              <CFormSelect
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="PENDING">PENDING</option>
                <option value="REJECTED">REJECTED</option>
                <option value="ACCEPTED">ACCEPTED</option>
                <option value="RECEIVED">RECEIVED</option>
                <option value="PICKUP_REQUESTED">PICKUP_REQUESTED</option>
                <option value="COMPLETED">COMPLETED</option>
                <option value="ALL">ALL</option>
              </CFormSelect>
            </CCol>
            <CCol xs={12} md={6}>
              <CFormInput
                type="text"
                placeholder="Search by name, email, phone, etc..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
              />
            </CCol>
            <CCol xs={12} md={3} className="text-md-end">
              <CSVLink
                data={filteredData}
                filename="dropoff_list.csv"
                style={{ textDecoration: "none" }}
              >
                <CButton color="primary" className="w-100 w-md-auto">
                  <CIcon icon={cilCloudDownload} className="me-2" />
                  Export CSV
                </CButton>
              </CSVLink>
            </CCol>
          </CRow>

          {loading ? (
            <div className="text-center py-5">
              <CSpinner color="primary" />
            </div>
          ) : (
            <DataTable
              columns={columns}
              data={filteredData}
              pagination
              striped
              highlightOnHover
              responsive
              persistTableHead
              progressPending={isUpdatingStatus}
              progressComponent={
                <div className="text-center py-3">
                  <CSpinner color="primary" />
                  <p className="mt-2">Updating status...</p>
                </div>
              }
            />
          )}
        </CCardBody>
      </CCard>

      {selectedRow && (
        <StatusChangeModal
          visible={statusModal}
          onClose={() => setStatusModal(false)}
          currentStatus={selectedRow.status || "pending"}
          onSave={handleStatusChange}
        />
      )}
    </>
  );
};

export default DropCustomerList;
