import React from 'react';
import { CFormInput } from '@coreui/react';

const FormInput = ({ type, name, id, value, onChange, required }) => {
  return (
    <CFormInput
      type={type}
      name={name}
      id={id}
      value={value}
      onChange={onChange}
      required={required}
    />
  );
};

export default FormInput;