import React from "react";

/**
 * Small reusable field for Formik integration.
 * Props:
 *  - label: string
 *  - id/name: string (name)
 *  - value, onChange, onBlur: come from Formik via field props
 *  - error, touched: used to show validation message
 */
export default function TextField({ label, name, type = "text", field, form }) {
  const { touched, errors } = form;
  const showError = touched[name] && errors[name];

  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} {...field} name={name} type={type} />
      {showError && <div className="error">{errors[name]}</div>}
    </div>
  );
}
