import { useState } from "react";

export default function App() {
  const [showResults, setShowResults] = useState(false);

  function handleFormSubmit(event) {
    event.preventDefault();

    console.log(event);
    setShowResults(true);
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
        >
          <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between items-start gap-1">
            <h1 className="capitalize text-slate-900 font-bold text-2xl">
              mortgage calculator
            </h1>
            <button
              type="reset"
              className="capitalize underline cursor-pointer"
              onClick={() => setShowResults(false)}
            >
              clear all
            </button>
          </header>

          <div className="flex flex-col gap-1">
            <label htmlFor="mortgage_amount" className="capitalize">
              mortgage amount
            </label>
            <div className="border border-slate-500 rounded-sm flex gap-2 has-focus:border-lime hover:border-lime group">
              <input
                type="text"
                name="mortgage_amount"
                id="mortgage_amount"
                inputMode="numeric"
                className="flex-1 font-bold text-slate-900 peer order-1 outline-none caret-slate-900"
              />
              <span className="bg-slate-100 px-3 py-2 rounded-tl-sm rounded-bl-sm font-bold peer-focus:bg-lime group-hover:bg-lime inline-block peer-focus:text-slate-900 peer-focus:font-black">
                £
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-7 md:flex-row">
            <div className="flex flex-col gap-1">
              <label htmlFor="mortgage_term" className="capitalize">
                mortgage term
              </label>
              <div className="border border-slate-500 rounded-sm flex gap-2 has-focus:border-lime hover:border-lime group">
                <input
                  type="text"
                  name="mortgage_term"
                  id="mortgage_term"
                  inputMode="numeric"
                  className="flex-1 font-bold text-slate-700 peer outline-none caret-slate-900 pl-2"
                />
                <span className="bg-slate-100 px-3 py-2 rounded-tr-sm rounded-br-sm font-bold peer-focus:bg-lime group-hover:bg-lime inline-block peer-focus:text-slate-900 peer-focus:font-black">
                  years
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="interest_rate" className="capitalize">
                interest rate
              </label>
              <div className="border border-slate-500 rounded-sm flex gap-2 has-focus:border-lime hover:border-lime group">
                <input
                  type="text"
                  name="interest_rate"
                  id="interest_rate"
                  inputMode="numeric"
                  className="flex-1 font-bold text-slate-700 peer outline-none caret-slate-900 pl-2"
                />
                <span className="bg-slate-100 px-3 py-2 rounded-tr-sm rounded-br-sm font-bold peer-focus:bg-lime group-hover:bg-lime inline-block peer-focus:text-slate-900 peer-focus:font-black">
                  %
                </span>
              </div>
            </div>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="capitalize">mortgage type</legend>
            <div className="space-y-2">
              <label className="capitalize font-bold text-slate-900 flex items-center p-1.5 md:p-2 gap-1.5 md:gap-2 border border-slate-500 rounded-sm cursor-pointer hover:bg-lime/10 has-checked:border-lime has-checked:bg-lime/20 hover:border-lime">
                <input
                  type="radio"
                  name="mortgage_type"
                  id="mortgage_type_repayment"
                  className="sr-only peer"
                />
                <span className="flex items-center justify-center size-4.5 border border-slate-700 rounded-full peer-checked:border-2 peer-checked:border-lime *:hidden peer-checked:*:inline">
                  <span className="size-2.5 rounded-full bg-lime transition-all duration-150"></span>
                </span>
                <span>repayment</span>
              </label>
              <label className="capitalize font-bold text-slate-900 border border-slate-500 rounded-sm p-1.5 md:p-2 flex items-center gap-1.5 md:gap-2  cursor-pointer hover:bg-lime/10 has-checked:border-lime has-checked:bg-lime/20 hover:border-lime">
                <input
                  type="radio"
                  name="mortgage_type"
                  id="mortgage_type_interest"
                  className="sr-only peer"
                />
                <span className="flex items-center justify-center size-4.5 border border-slate-700 rounded-full peer-checked:border-2 peer-checked:border-lime *:hidden peer-checked:*:inline">
                  <span className="size-2.5 rounded-full bg-lime  transition-all duration-15"></span>
                </span>
                <span>interest only</span>
              </label>
            </div>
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
                    £1,797.74
                  </span>
                </p>
                <hr />
                <p className="flex flex-col gap-2">
                  <span>Total you&apos;ll repay over the term</span>
                  <span className="text-white text-2xl font-bold">
                    £539,322.94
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
    </div>
  );
}
