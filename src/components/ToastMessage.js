import React from 'react';
import { CToast, CToastBody, CToastClose } from '@coreui/react';

const ToastMessage = ({ autohide, color, visible, setVisible, children }) => {
  return (
    <CToast
      autohide={autohide}
      color={color}
      className="text-white align-items-center"
      visible={visible}
    >
      <div className="d-flex">
        <CToastBody>{children}</CToastBody>
        <CToastClose onClick={() => setVisible(false)} className="me-2 m-auto" white />
      </div>
    </CToast>
  );
};

export default ToastMessage;
