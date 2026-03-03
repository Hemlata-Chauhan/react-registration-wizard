function Step3({ prevStep, values, handleSubmit }) {
  return (
    <div>
      <h2>Review & Submit</h2>

      <p><strong>First Name:</strong> {values.firstName}</p>
      <p><strong>Last Name:</strong> {values.lastName}</p>
      <p><strong>DOB:</strong> {values.dob}</p>
      <p><strong>Email:</strong> {values.email}</p>

      <button onClick={prevStep}>Back</button>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Step3;