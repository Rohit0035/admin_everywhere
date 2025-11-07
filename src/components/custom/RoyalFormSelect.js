import React from 'react';
import { CFormSelect } from '@coreui/react';

const RoyalFormSelect = ({ value, onChange, options, placeholder }) => {
  return (
    <CFormSelect value={value} onChange={onChange}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option, index) => (
        <option key={index} value={option}>{option}</option>
      ))}
    </CFormSelect>
  );
};

export default RoyalFormSelect;
