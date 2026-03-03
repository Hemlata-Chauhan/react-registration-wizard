import { useState, useEffect } from "react";

function Step2({ nextStep, prevStep, handleChange, values }) {
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    let newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(values.email))
      newErrors.email = "Invalid email";

    if (values.password.length < 8)
      newErrors.password = "Password must be 8+ characters";

    if (values.password !== values.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
  }, [values]);

  const isValid = Object.keys(errors).length === 0;

  return (
    <form>
      <h2>Account Details</h2>

      <input
        type="email"
        placeholder="Email"
        value={values.email}
        onChange={handleChange("email")}
      />
      {errors.email && <p style={{color:"red"}}>{errors.email}</p>}

      <div>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={values.password}
          onChange={handleChange("password")}
        />
        <span onClick={() => setShowPassword(!showPassword)}>
          👁
        </span>
      </div>
      {errors.password && <p style={{color:"red"}}>{errors.password}</p>}

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Confirm Password"
        value={values.confirmPassword}
        onChange={handleChange("confirmPassword")}
      />
      {errors.confirmPassword && (
        <p style={{color:"red"}}>{errors.confirmPassword}</p>
      )}

      <button type="button" onClick={prevStep}>Back</button>
      <button type="button" disabled={!isValid} onClick={nextStep}>
        Next
      </button>
    </form>
  );
}

export default Step2;