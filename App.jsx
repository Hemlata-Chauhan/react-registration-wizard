import { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import ProgressBar from "./components/ProgressBar";
import Success from "./components/Success";

function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleChange = (input) => (e) => {
    setFormData({ ...formData, [input]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("Final Data:", formData);
    setStep(4);
  };

  if (step === 4) return <Success />;

  return (
    <div className="container">
      <ProgressBar step={step} />
      
      {step === 1 && (
        <Step1
          nextStep={nextStep}
          handleChange={handleChange}
          values={formData}
        />
      )}

      {step === 2 && (
        <Step2
          nextStep={nextStep}
          prevStep={prevStep}
          handleChange={handleChange}
          values={formData}
        />
      )}

      {step === 3 && (
        <Step3
          prevStep={prevStep}
          values={formData}
          handleSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

export default App;