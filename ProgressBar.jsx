function ProgressBar({ step }) {
  const percentage = (step / 3) * 100;

  return (
    <div className="progress-container">
      <p style={{ textAlign: "center", marginBottom: "8px" }}>
        Step {step} of 3
      </p>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;