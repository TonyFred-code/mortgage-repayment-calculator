export default function App() {
  return (
    <div className="min-h-dvh md:flex flex-col items-center justify-center md:py-8">
      <div className="w-full max-w-lg lg:max-w-4xl xl:max-w-5xl lg:flex bg-white md:rounded-xl lg:rounded-2xl">
        <form className="px-5 py-8 md:py-8 lg:px-7 lg:py-10 space-y-7 flex-1">
          <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between items-start gap-1">
            <h1 className="capitalize text-slate-900 font-bold text-2xl">
              mortgage calculator
            </h1>
            <button type="reset" className="capitalize underline">
              clear all
            </button>
          </header>

          <div className="flex flex-col gap-1">
            <label htmlFor="mortgage_amount" className="capitalize">
              mortgage amount
            </label>
            <div className="border border-slate-500 rounded-sm flex gap-2">
              <span className="bg-slate-100 px-3 py-2 rounded-tl-sm rounded-bl-sm font-bold">
                £
              </span>
              <input
                type="text"
                name="mortgage_amount"
                id="mortgage_amount"
                inputMode="numeric"
                className="flex-1"
              />
            </div>
          </div>

          <div className="flex flex-col gap-7 md:flex-row">
            <div className="flex flex-col gap-1">
              <label htmlFor="mortgage_term" className="capitalize">
                mortgage term
              </label>
              <div className="border border-slate-500 rounded-sm flex gap-2">
                <input
                  type="text"
                  name="mortgage_term"
                  id="mortgage_term"
                  inputMode="numeric"
                  className="flex-1"
                />
                <span className="bg-slate-100 px-3 py-2 rounded-tr-sm rounded-br-sm font-bold">
                  years
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="interest_rate" className="capitalize">
                interest rate
              </label>
              <div className="border border-slate-500 rounded-sm flex gap-2">
                <input
                  type="text"
                  name="mortgage_amount"
                  id="mortgage_amount"
                  inputMode="numeric"
                  className="flex-1"
                />
                <span className="bg-slate-100 px-3 py-2 rounded-tr-sm rounded-br-sm font-bold">
                  %
                </span>
              </div>
            </div>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="capitalize">mortgage type</legend>
            <div className="space-y-2">
              <div className="border border-slate-500 rounded-sm p-1.5 space-x-1.5 md:p-2">
                <input
                  type="radio"
                  name="mortgage_type"
                  id="mortgage_type_repayment"
                />
                <label
                  htmlFor="mortgage_type_repayment"
                  className="capitalize font-bold text-slate-900"
                >
                  repayment
                </label>
              </div>
              <div className="border border-slate-500 rounded-sm p-1.5 space-x-1.5 md:p-2">
                <input
                  type="radio"
                  name="mortgage_type"
                  id="mortgage_type_interest"
                />
                <label
                  htmlFor="mortgage_type_interest"
                  className="capitalize font-bold text-slate-900"
                >
                  interest only
                </label>
              </div>
            </div>
          </fieldset>

          <div>
            <button
              type="submit"
              className="flex gap-2 rounded-full px-4 py-2.5 bg-lime text-slate-900 w-full items-center justify-center font-bold capitalize lg:w-9/12"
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

        <section className="flex-1">
          <div className="bg-slate-900 flex flex-col h-full items-center p-4 text-center gap-2.5 md:rounded-b-xl lg:rounded-br-2xl lg:rounded-tr-2xl lg:rounded-bl-[75px]">
            <div>
              <img src="/images/illustration-empty.svg" alt="" />
            </div>
            <h2 className="text-white font-bold text-xl">Results shown here</h2>
            <p className="text-slate-300">
              Complete the form and click &quot;calculate repayments&quot; to
              see what your monthly repayments would be.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
