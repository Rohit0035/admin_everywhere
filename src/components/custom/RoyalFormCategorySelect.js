import React from 'react';
import { CFormSelect } from '@coreui/react';

const RoyalFormCategorySelect = ({ name, id, value, onChange, required, options, placeholder }) => {
  return (
    <CFormSelect
      name={name}
      id={id}
      value={value || ''}
      onChange={onChange}
      required={required}
    >
      <option value="">{placeholder}</option>
      {options.map(option => (
        <option key={option.id} value={option.id}>{option.Category}</option>
      ))}
    </CFormSelect>
  );
};

export default RoyalFormCategorySelect;
