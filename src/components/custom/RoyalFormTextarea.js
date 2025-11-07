// src/components/custom/FormTextarea.js
import React from 'react';
import RoyalFormFeedback from './RoyalFormFeedback';

const RoyalFormTextarea = ({ name, id, value, onChange, required, feedback }) => {
  return (
    <>
      <textarea
        name={name}
        id={id}
        className="form-control"
        value={value}
        onChange={onChange}
        required={required}
      />
      <RoyalFormFeedback invalid>{feedback}</RoyalFormFeedback>
    </>
  );
};

export default RoyalFormTextarea;
