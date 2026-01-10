import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { calculateMortgage } from "./helpers/mortgage.js";

export default function App() {
  const [showResults, setShowResults] = useState(false);
  const [amountDetails, setAmountDetails] = useState({
    value: "",
    focused: false,
    error: null,
  });
  const [termsDetails, setTermsDetails] = useState({
    value: "",
    error: null,
  });
  const [interestDetails, setInterestDetails] = useState({
    value: "",
    error: null,
  });
  const [typeDetails, setTypeDetails] = useState({
    value: "",
    error: null,
  });
  const [results, setResults] = useState({
    monthlyRepayment: 0,
    totalRepayment: 0,
  });

  function processFormData() {
    setResults(
      calculateMortgage(
        Number(amountDetails.value),
        Number(termsDetails.value),
        Number(interestDetails.value),
        typeDetails.value
      )
    );
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    let updateAmountErr = null,
      updatedInterestErr = null,
      updatedTermsErr = null,
      updatedTypeErr = null;

    if (!amountDetails.value) {
      updateAmountErr = "This field is required";
    }

    if (!interestDetails.value) {
      updatedInterestErr = "This field is required";
    }

    if (!termsDetails.value) {
      updatedTermsErr = "This field is required";
    }

    const formData = new FormData(event.target);

    const type = formData.get("mortgage_type");

    if (!type) {
      updatedTypeErr = "This field is required";
    }

    if (
      updateAmountErr ||
      updatedInterestErr ||
      updatedTermsErr ||
      updatedTypeErr
    ) {
      setAmountDetails({
        ...amountDetails,
        error: updateAmountErr,
      });
      setInterestDetails({
        ...interestDetails,
        error: updatedInterestErr,
      });
      setTermsDetails({
        ...termsDetails,
        error: updatedTermsErr,
      });
      setTypeDetails({
        ...typeDetails,
        error: updatedTypeErr,
      });
      return;
    }

    processFormData();
    setShowResults(true);
  }

  function amountInput(event) {
    let rawAmount = event.target.value.replace(/[^\d.]/g, "");

    const parts = rawAmount.split(".");

    if (parts.length >= 2) {
      rawAmount = `${parts[0]}.${parts[1]}`;
    }

    const match = rawAmount.match(/^\d+(\.\d{0,2})?/);
    const finalAmount = match ? match[0] : "";

    if (finalAmount && Number(finalAmount) >= 1_000_000_000_000) {
      toast("Amount is over the 1,000,000,000,000 value limit", {
        type: "warning",
      });
      return;
    }

    setAmountDetails({
      ...amountDetails,
      value: match ? match[0] : "",
      error: null,
    });
  }

  function formattedAmount() {
    if (!amountDetails.value) return "";

    if (amountDetails.value.includes(".")) {
      const [wholeNum, decimal] = amountDetails.value.split(".");

      return `${new Intl.NumberFormat().format(wholeNum)}.${decimal.padEnd(2, "0")}`;
    }

    return new Intl.NumberFormat().format(amountDetails.value);
  }

  function termsInput(event) {
    let value = event.target.value.replace(/\D/g, "");

    if (!value) {
      setTermsDetails({ ...termsDetails, value: "" });
      return;
    }

    value = Number(value);

    if (value < 0 || value > 120) {
      toast("Must input a valid years between 1 and 120", { type: "info" });
      return;
    }

    setTermsDetails({ value: String(value), error: null });
  }

  function interestInput(event) {
    let value = event.target.value.replace(/[^\d.]/g, "");

    const parts = value.split(".");

    if (parts.length >= 2) {
      value = `${parts[0]}.${parts[1]}`;
    }

    if (value !== "" && Number(value) > 100) {
      toast("Interest rate must be between 0% and 100%", { type: "info" });
      return;
    }

    const match = value.match(/^\d+(\.\d{0,2})?/);
    setInterestDetails({
      value: match ? match[0] : "",
      error: null,
    });
  }

  function typeInput(event) {
    setTypeDetails({ value: event.target.value, error: null });
  }

  function handleFormReset() {
    setShowResults(false);
    setAmountDetails({ value: "", focused: false, error: null });
    setInterestDetails({ value: "", error: null });
    setTermsDetails({ value: "", error: null });
    setTypeDetails({ value: "", error: null });
  }

  return (
    <div className="min-h-dvh md:flex flex-col items-center justify-center md:py-8">
      <div className="w-full max-w-lg lg:max-w-4xl xl:max-w-5xl lg:flex bg-white md:rounded-xl lg:rounded-2xl">
        <form
          className="px-5 py-8 md:py-8 lg:px-7 lg:py-10 space-y-7 flex-1"
          onSubmit={handleFormSubmit}
          onChange={() => {
            if (showResults) setShowResults(false);
          }}
          noValidate
        >
          <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between items-start gap-1">
            <h1 className="capitalize text-slate-900 font-bold text-2xl">
              mortgage calculator
            </h1>
            <button
              type="reset"
              className="capitalize underline cursor-pointer"
              onClick={handleFormReset}
            >
              clear all
            </button>
          </header>

          <div className="flex flex-col gap-2">
            <label htmlFor="mortgage_amount" className="capitalize">
              mortgage amount
            </label>
            <div
              className={`border ${amountDetails.error ? "border-red" : "border-slate-500"} rounded-sm flex gap-2 has-focus:border-lime hover:border-lime group`}
            >
              <input
                type="text"
                name="mortgage_amount"
                id="mortgage_amount"
                inputMode="decimal"
                required
                aria-required={!!amountDetails.error}
                value={
                  amountDetails.focused
                    ? amountDetails.value
                    : formattedAmount()
                }
                onChange={amountInput}
                onFocus={() => {
                  setAmountDetails({
                    ...amountDetails,
                    focused: true,
                  });
                }}
                onBlur={() =>
                  setAmountDetails({
                    ...amountDetails,
                    focused: false,
                  })
                }
                className="flex-1 font-bold text-slate-900 peer order-1 outline-none caret-slate-900"
              />
              <span
                className={`px-3 py-2 rounded-tl-sm rounded-bl-sm font-bold peer-focus:bg-lime ${amountDetails.error ? "text-white bg-red" : "bg-slate-100"} group-hover:bg-lime inline-block peer-focus:text-slate-900 peer-focus:font-black`}
              >
                £
              </span>
            </div>
            {amountDetails.error && (
              <span className="text-red text-sm">{amountDetails.error}</span>
            )}
          </div>

          <div className="flex flex-col gap-7 md:flex-row">
            <div className="flex flex-col gap-1">
              <label htmlFor="mortgage_term" className="capitalize">
                mortgage term
              </label>
              <div
                className={`border ${termsDetails.error ? "border-red" : "border-slate-500"} rounded-sm flex gap-2 has-focus:border-lime hover:border-lime group`}
              >
                <input
                  type="text"
                  name="mortgage_term"
                  id="mortgage_term"
                  inputMode="numeric"
                  className="flex-1 font-bold text-slate-700 peer outline-none caret-slate-900 pl-2"
                  value={termsDetails.value}
                  onChange={termsInput}
                />
                <span
                  className={`px-3 py-2 rounded-tr-sm rounded-br-sm font-bold peer-focus:bg-lime group-hover:bg-lime inline-block peer-focus:font-black ${termsDetails.error ? "bg-red text-white" : "bg-slate-100 text-slate-900"}`}
                >
                  years
                </span>
              </div>
              {termsDetails.error && (
                <span className="text-red text-sm">{termsDetails.error}</span>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="interest_rate" className="capitalize">
                interest rate
              </label>
              <div
                className={`border ${interestDetails.error ? "border-red" : "border-slate-500"} rounded-sm flex gap-2 has-focus:border-lime hover:border-lime group`}
              >
                <input
                  type="text"
                  name="interest_rate"
                  id="interest_rate"
                  inputMode="decimal"
                  className="flex-1 font-bold text-slate-700 peer outline-none caret-slate-900 pl-2"
                  value={interestDetails.value}
                  onChange={interestInput}
                />
                <span
                  className={`px-3 py-2 rounded-tr-sm rounded-br-sm font-bold peer-focus:bg-lime group-hover:bg-lime inline-block peer-focus:font-black ${interestDetails.error ? "bg-red text-white" : "bg-slate-100 text-slate-900"}`}
                >
                  %
                </span>
              </div>
              {interestDetails.error && (
                <span className="text-red text-sm">
                  {interestDetails.error}
                </span>
              )}
            </div>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="capitalize">mortgage type</legend>
            <div className="space-y-2">
              <label className="capitalize font-bold text-slate-900 flex items-center p-1.5 md:p-2 gap-1.5 md:gap-2 border border-slate-500 rounded-sm cursor-pointer hover:bg-lime/10 has-checked:border-lime focus:bg-lime/10 focus:border-lime has-checked:bg-lime/20 has-focus:bg-lime/10 hover:border-lime">
                <input
                  type="radio"
                  name="mortgage_type"
                  id="mortgage_type_repayment"
                  className="sr-only peer"
                  value={"repayment"}
                  onChange={typeInput}
                  checked={typeDetails.value === "repayment"}
                />
                <span className="flex items-center justify-center size-4.5 border border-slate-700 rounded-full peer-checked:border-2 peer-checked:border-lime *:hidden peer-checked:*:inline">
                  <span className="size-2.5 rounded-full bg-lime transition-all duration-150"></span>
                </span>
                <span>repayment</span>
              </label>
              <label className="capitalize font-bold text-slate-900 border border-slate-500 rounded-sm p-1.5 md:p-2 flex items-center gap-1.5 md:gap-2 cursor-pointer hover:bg-lime/10 has-checked:border-lime has-focus:bg-lime-10 focus:bg-lime/10 has-checked:bg-lime/20 hover:border-lime focus:border-lime">
                <input
                  type="radio"
                  name="mortgage_type"
                  id="mortgage_type_interest"
                  className="sr-only peer"
                  value={"interest"}
                  onChange={typeInput}
                  checked={typeDetails.value === "interest"}
                />
                <span className="flex items-center justify-center size-4.5 border border-slate-700 rounded-full peer-checked:border-2 peer-checked:border-lime *:hidden peer-checked:*:inline">
                  <span className="size-2.5 rounded-full bg-lime  transition-all duration-15"></span>
                </span>
                <span>interest only</span>
              </label>
            </div>
            {typeDetails.error && (
              <span className="text-red text-sm">{typeDetails.error}</span>
            )}
          </fieldset>

          <div>
            <button
              type="submit"
              className="flex gap-2 rounded-full px-4 py-2.5 bg-lime text-slate-900 w-full items-center justify-center font-bold capitalize lg:w-9/12 hover:bg-lime/80 cursor-pointer shadow-key active:shadow-none active:translate-y-0.5"
            >
              <span>
                <img
                  src="/images/icon-calculator.svg"
                  className="size-5"
                  alt=""
                />
              </span>
              <span>calculate repayments</span>
            </button>
          </div>
        </form>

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
