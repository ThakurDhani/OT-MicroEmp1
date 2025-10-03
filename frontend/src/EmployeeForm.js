import React from "react";
import { Page, Grid } from "tabler-react";
import SiteWrapper from "./SiteWrapper.react";
import { Button, Form, FormGroup, Label, Input } from 'reactstrap';
import { withFormik } from 'formik';
import { EMPLOYEE_API_BASE_URL } from "./config";

const EmployeeForm = ({ values, handleChange, handleSubmit, isSubmitting, errors, touched }) => {
  return (
    <SiteWrapper>
      <Page.Card title="Employee Registration"></Page.Card>
      <Grid.Col md={6} lg={6}>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            {touched.id && errors.id && <p className="red">{errors.id}</p>}
            <Label for="id">Employee ID</Label>
            <Input
              type="text"
              name="id"
              value={values.id}
              onChange={handleChange}
              id="id"
              placeholder="Employee ID"
            />
          </FormGroup>

          <FormGroup>
            {touched.name && errors.name && <p className="red">{errors.name}</p>}
            <Label for="name">Name</Label>
            <Input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              id="name"
              placeholder="Employee Name"
            />
          </FormGroup>

          <FormGroup>
            {touched.address && errors.address && <p className="red">{errors.address}</p>}
            <Label for="address">Address</Label>
            <Input
              type="text"
              name="address"
              value={values.address}
              onChange={handleChange}
              id="address"
              placeholder="Employee Address"
            />
          </FormGroup>

          <FormGroup>
            {touched.email && errors.email && <p className="red">{errors.email}</p>}
            <Label for="email">Email ID</Label>
            <Input
              type="text"
              name="email"
              value={values.email}
              onChange={handleChange}
              id="email"
              placeholder="Email ID"
            />
          </FormGroup>

          <FormGroup>
            {touched.phone_number && errors.phone_number && <p className="red">{errors.phone_number}</p>}
            <Label for="phone_number">Phone Number</Label>
            <Input
              type="text"
              name="phone_number"
              value={values.phone_number}
              onChange={handleChange}
              id="phone_number"
              placeholder="Phone Number"
            />
          </FormGroup>

          <FormGroup>
            {touched.annual_package && errors.annual_package && <p className="red">{errors.annual_package}</p>}
            <Label for="annual_package">Annual Package</Label>
            <Input
              type="number"
              name="annual_package"
              value={values.annual_package}
              onChange={handleChange}
              id="annual_package"
              placeholder="Annual Package"
            />
          </FormGroup>

          <FormGroup>
            {touched.designation && errors.designation && <p className="red">{errors.designation}</p>}
            <Label for="designation">Job Role</Label>
            <Input type="select" name="designation" id="designation" value={values.designation} onChange={handleChange}>
              <option value="">Select Role</option>
              <option value="Developer">Developer</option>
              <option value="DevOps">DevOps</option>
            </Input>
          </FormGroup>

          <FormGroup>
            {touched.status && errors.status && <p className="red">{errors.status}</p>}
            <Label for="status">Status</Label>
            <Input type="select" name="status" id="status" value={values.status} onChange={handleChange}>
              <option value="">Select Status</option>
              <option value="Ex-Employee">Ex-Employee</option>
              <option value="Current Employee">Current Employee</option>
            </Input>
          </FormGroup>

          <FormGroup>
            {touched.office_location && errors.office_location && <p className="red">{errors.office_location}</p>}
            <Label for="office_location">Location</Label>
            <Input type="select" name="office_location" id="office_location" value={values.office_location} onChange={handleChange}>
              <option value="">Select Location</option>
              <option value="Delhi">Delhi</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Newyork">Newyork</option>
            </Input>
          </FormGroup>

          <FormGroup>
            {touched.joining_date && errors.joining_date && <p className="red">{errors.joining_date}</p>}
            <Label for="joining_date">Joining Date</Label>
            <Input
              type="date"
              name="joining_date"
              id="joining_date"
              placeholder="Joining Date"
              value={values.joining_date}
              onChange={handleChange}
            />
          </FormGroup>

          <Button color="primary" disabled={isSubmitting}>Submit</Button>
        </Form>
      </Grid.Col>
    </SiteWrapper>
  );
};

const FormikEmployee = withFormik({
  mapPropsToValues() {
    return {
      id: "",
      name: "",
      address: "",
      email: "",
      phone_number: "",
      annual_package: "",
      job_role: "",
      status: "",
      location: "",
      joining_date: ""
    };
  },
  async handleSubmit(values, { setSubmitting, resetForm }) {
    try {
      const response = await fetch(`${EMPLOYEE_API_BASE_URL}/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        alert("✅ Employee created successfully!");
        resetForm();
      } else {
        const err = await response.json();
        alert("❌ Error: " + JSON.stringify(err));
      }
    } catch (err) {
      console.error(err);
      alert("🚨 Failed to connect to API");
    }
    setSubmitting(false);
  }
})(EmployeeForm);

export default FormikEmployee;
