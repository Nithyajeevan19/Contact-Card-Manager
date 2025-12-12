import React from "react";
import { Formik, Field, Form } from "formik";
import * as Yup from "yup";
import TextField from "./TextField";

/**
 * ContactForm:
 * - Uses Formik for state & submission
 * - Uses Yup schema for validation
 * - onAdd(contact) - called on successful submit with form values
 */

const ContactSchema = Yup.object().shape({
  name: Yup.string().min(2, "Too short").required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .matches(/^\d{7,15}$/, "Phone must be 7–15 digits")
    .optional()
    .nullable(),
  age: Yup.number()
    .min(1, "Age must be >= 1")
    .max(120, "Age too high")
    .integer("Age must be an integer")
    .optional()
    .nullable(),
});

export default function ContactForm({ onAdd }) {
  return (
    <Formik
      initialValues={{ name: "", email: "", phone: "", age: "" }}
      validationSchema={ContactSchema}
      onSubmit={(values, { resetForm, setSubmitting }) => {
        // convert empty strings to undefined/null where appropriate
        const payload = {
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone ? values.phone.trim() : undefined,
          age: values.age ? Number(values.age) : undefined,
        };

        // Simulate async saving (you could replace with API call)
        setTimeout(() => {
          onAdd(payload);
          resetForm();
          setSubmitting(false);
        }, 300);
      }}
    >
      {(formikProps) => (
        <Form className="form">
          <Field name="name" component={TextField} label="Name" />
          <Field name="email" component={TextField} label="Email" type="email" />
          <Field name="phone" component={TextField} label="Phone" />
          <Field name="age" component={TextField} label="Age" type="number" />

          <div className="actions">
            <button type="submit" disabled={formikProps.isSubmitting}>
              {formikProps.isSubmitting ? "Adding..." : "Add Contact"}
            </button>
            <button
              type="button"
              onClick={() => formikProps.resetForm()}
              disabled={formikProps.isSubmitting}
            >
              Reset
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
