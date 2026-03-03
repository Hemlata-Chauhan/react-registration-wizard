import { useState, useEffect } from "react";

function Step1({ nextStep, handleChange, values }) {
  const [errors, setErrors] = useState({});

  useEffect(() => {
    let newErrors = {};

    if (!values.firstName) newErrors.firstName = "First name required";
    if (!values.lastName) newErrors.lastName = "Last name required";
    if (!values.dob) newErrors.dob = "Date of birth required";

    setErrors(newErrors);
  }, [values]);

  const isValid = Object.keys(errors).length === 0;

  return (
    <form>
      <h2>Personal Info</h2>

      <input
        type="text"
        placeholder="First Name"
        value={values.firstName}
        onChange={handleChange("firstName")}
      />
      {errors.firstName && <p style={{color:"red"}}>{errors.firstName}</p>}

      <input
        type="text"
        placeholder="Last Name"
        value={values.lastName}
        onChange={handleChange("lastName")}
      />
      {errors.lastName && <p style={{color:"red"}}>{errors.lastName}</p>}

      <input
        type="date"
        value={values.dob}
        onChange={handleChange("dob")}
      />
      {errors.dob && <p style={{color:"red"}}>{errors.dob}</p>}

      <button type="button" disabled={!isValid} onClick={nextStep}>
        Next
      </button>
    </form>
  );
}

export default Step1;