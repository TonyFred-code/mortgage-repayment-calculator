import { bool, number, shape } from "prop-types";

export default function Results({ results, showResults }) {
  const { monthlyRepayment, totalRepayment } = results;

  return (
    <section className="flex-1 bg-slate-900/90 text-slate-500 flex items-center p-6 gap-2.5 md:rounded-b-xl lg:rounded-br-2xl justify-center lg:rounded-tr-2xl lg:rounded-bl-[75px]">
      {showResults ? (
        <div className="h-full flex flex-col gap-4">
          <h2 className="text-white font-bold text-2xl">Your results</h2>
          <p className="mb-4 text-sm">
            Your results are shown below based on the information you provided.
            To adjust the results, edit the form and click &quot;calculate
            repayments&quot; again.
          </p>
          <div className="bg-slate-900 shadow-results rounded-t-md p-4 space-y-3.5 md:p-5">
            <p className="flex flex-col gap-2">
              <span>Your monthly repayments</span>
              <span className="text-lime text-[42px] font-bold">
                {new Intl.NumberFormat("en-UK", {
                  style: "currency",
                  currency: "GBP",
                }).format(monthlyRepayment)}
              </span>
            </p>
            <hr />
            <p className="flex flex-col gap-2">
              <span>Total you&apos;ll repay over the term</span>
              <span className="text-white text-2xl font-bold">
                {new Intl.NumberFormat("en-UK", {
                  style: "currency",
                  currency: "GBP",
                }).format(totalRepayment)}
              </span>
            </p>
          </div>
        </div>
      ) : (
        <div className="flex-col h-full flex items-center justify-center text-center gap-3">
          <div>
            <img src="/images/illustration-empty.svg" alt="" />
          </div>
          <h2 className="text-white font-bold text-xl">Results shown here</h2>
          <p className="text-slate-300">
            Complete the form and click &quot;calculate repayments&quot; to see
            what your monthly repayments would be.
          </p>
        </div>
      )}
    </section>
  );
}

Results.propTypes = {
  showResults: bool.isRequired,
  results: shape({
    monthlyRepayment: number.isRequired,
    totalRepayment: number.isRequired,
  }),
};
