import { useState } from "react";
import { ToastContainer } from "react-toastify";
import { calculateMortgage } from "./helpers/mortgage.js";
import Form from "./components/Form.jsx";
import Results from "./components/Results.jsx";

export default function App() {
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState({
    monthlyRepayment: 0,
    totalRepayment: 0,
  });

  function processFormData(amount, terms, interestRate, type) {
    setResults(calculateMortgage(amount, terms, interestRate, type));
  }

  return (
    <div className="min-h-dvh md:flex flex-col items-center justify-center md:py-8">
      <div className="w-full max-w-lg lg:max-w-4xl xl:max-w-5xl lg:flex bg-white md:rounded-xl lg:rounded-2xl">
        <Form
          processFormData={processFormData}
          setShowResults={setShowResults}
        />
        <Results results={results} showResults={showResults} />
      </div>
      <ToastContainer stacked />
    </div>
  );
}
