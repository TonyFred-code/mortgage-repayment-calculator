import { useState } from "react";
import { ToastContainer } from "react-toastify";
import { calculateMortgage } from "./helpers/mortgage.js";
import Form from "./components/Form.jsx";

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
        <section className="flex-1 bg-slate-900/90 text-slate-500 flex items-center p-6 gap-2.5 md:rounded-b-xl lg:rounded-br-2xl justify-center lg:rounded-tr-2xl lg:rounded-bl-[75px]">
          {showResults ? (
            <div className="h-full flex flex-col gap-4">
              <h2 className="text-white font-bold text-2xl">Your results</h2>
              <p className="mb-4 text-sm">
                Your results are shown below based on the information you
                provided. To adjust the results, edit the form and click
                &quot;calculate repayments&quot; again.
              </p>
              <div className="bg-slate-900 shadow-results rounded-t-md p-4 space-y-3.5 md:p-5">
                <p className="flex flex-col gap-2">
                  <span>Your monthly repayments</span>
                  <span className="text-lime text-[42px] font-bold">
                    {new Intl.NumberFormat("en-UK", {
                      style: "currency",
                      currency: "GBP",
                    }).format(results.monthlyRepayment)}
                  </span>
                </p>
                <hr />
                <p className="flex flex-col gap-2">
                  <span>Total you&apos;ll repay over the term</span>
                  <span className="text-white text-2xl font-bold">
                    {new Intl.NumberFormat("en-UK", {
                      style: "currency",
                      currency: "GBP",
                    }).format(results.totalRepayment)}
                  </span>
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-col h-full flex items-center justify-center text-center gap-3">
              <div>
                <img src="/images/illustration-empty.svg" alt="" />
              </div>
              <h2 className="text-white font-bold text-xl">
                Results shown here
              </h2>
              <p className="text-slate-300">
                Complete the form and click &quot;calculate repayments&quot; to
                see what your monthly repayments would be.
              </p>
            </div>
          )}
        </section>
      </div>
      <ToastContainer stacked />
    </div>
  );
}
