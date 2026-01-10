function currencyFormat(value) {
  return Number.parseFloat(value).toFixed(2);
}

function repaymentMortgage(amount, months, monthlyInterestRate) {
  const monthlyRepayment =
    amount *
    ((monthlyInterestRate * Math.pow(1 + monthlyInterestRate, months)) /
      (Math.pow(1 + monthlyInterestRate, months) - 1));
  const totalRepayment = monthlyRepayment * months;

  return {
    monthlyRepayment: currencyFormat(monthlyRepayment),
    totalRepayment: currencyFormat(totalRepayment),
  };
}

function interestOnlyMortgage(amount, months, monthlyInterestRate) {
  const monthlyRepayment = amount * monthlyInterestRate;
  const totalRepayment = monthlyRepayment * months + amount;

  return {
    monthlyRepayment: currencyFormat(monthlyRepayment),
    totalRepayment: currencyFormat(totalRepayment),
  };
}

export function calculateMortgage(amount, term, interestRate, type) {
  const months = term * 12,
    monthlyInterestRate = interestRate / 100 / 12;

  if (type === "repayment")
    return repaymentMortgage(amount, months, monthlyInterestRate);

  return interestOnlyMortgage(amount, months, monthlyInterestRate);
}
