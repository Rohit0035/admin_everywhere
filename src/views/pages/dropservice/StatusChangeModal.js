import React, { useState, useEffect } from "react";
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CButton,
} from "@coreui/react";

const StatusChangeModal = ({ visible, onClose, currentStatus, onSave }) => {
  const [selectedStatus, setSelectedStatus] = useState(currentStatus);

  useEffect(() => {
    setSelectedStatus(currentStatus);
  }, [currentStatus]);

  const statuses = [
    { label: "Rejected", value: "rejected", color: "danger" },
    { label: "Accepted", value: "accepted", color: "success" },
    { label: "Received", value: "received", color: "info" },
    { label: "Completed", value: "completed", color: "primary" },
  ];

  return (
    <CModal visible={visible} onClose={onClose} alignment="center">
      <CModalHeader>
        <CModalTitle>Change Status</CModalTitle>
      </CModalHeader>

      <CModalBody className="text-start">
        {/* STATUS BUTTONS */}
        {statuses.map((item) => (
          <CButton
            key={item.value}
            color={item.color}
            className={`m-2 text-white ${
              selectedStatus === item.value
                ? "border border-4 border-dark scale-105"
                : ""
            }`}
            onClick={() => setSelectedStatus(item.value)}
          >
            {item.label}
          </CButton>
        ))}

        <hr />

        {/* ACTION BUTTONS */}
        <div className="mt-4 text-end">
          <CButton color="secondary" className="me-2" onClick={onClose}>
            Cancel
          </CButton>

          <CButton
            color="primary"
            disabled={!selectedStatus || selectedStatus === "pending"}
            onClick={() => {
              onSave(selectedStatus);
              onClose();
            }}
          >
            Save Status
          </CButton>
        </div>
      </CModalBody>
    </CModal>
  );
};

export default StatusChangeModal;
