import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function LoanCalculator() {
  const [homePrice, setHomePrice] = useState<number>(300000);
  const [downPayment, setDownPayment] = useState<number>(60000);
  const [interestRate, setInterestRate] = useState<number>(5);
  const [years, setYears] = useState<number>(30);
  const [extraPayment, setExtraPayment] = useState<number>(0);
  const [propertyTax, setPropertyTax] = useState<number>(3000);
  const [insurance, setInsurance] = useState<number>(1200);
  const [biWeekly, setBiWeekly] = useState<boolean>(false);

  const [result, setResult] = useState<any>(null);

  const calculateLoan = () => {
    const loanAmount = homePrice - downPayment;
    const r = interestRate / 100 / 12;
    const n = years * 12;

    const basePayment =
      r === 0
        ? loanAmount / n
        : (loanAmount * r * Math.pow(1 + r, n)) /
          (Math.pow(1 + r, n) - 1);

    let balance = loanAmount;
    let totalInterest = 0;
    let months = 0;

    const amortization = [];

    while (balance > 0 && months < 1000 * 12) {
      const interest = balance * r;
      const principal = basePayment - interest + extraPayment;

      totalInterest += interest;
      balance -= principal;
      months++;

      amortization.push({
        month: months,
        interest,
        principal,
        balance: balance < 0 ? 0 : balance
      });

      if (balance < 0) balance = 0;
    }

    const totalPaid =
      basePayment * months +
      extraPayment * months;

    const monthlyTax = propertyTax / 12;
    const monthlyInsurance = insurance / 12;

    const fullMonthlyPayment =
      basePayment + monthlyTax + monthlyInsurance;

    const biWeeklyPayment = biWeekly
      ? (fullMonthlyPayment * 12) / 26
      : null;

    setResult({
      loanAmount,
      basePayment,
      fullMonthlyPayment,
      totalInterest,
      totalPaid,
      months,
      amortization,
      biWeeklyPayment
    });
  };

  return (
    <section id="loan">
      <h2 className="card-title">
        🏦 Advanced Mortgage & Loan Calculator
      </h2>

      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Use this advanced loan and mortgage calculator to estimate your monthly payments, total interest, and full repayment cost.
      </p>

      <p>
      Enter your home price, down payment, interest rate, and loan term to calculate your mortgage payment instantly. You can also include property tax, insurance, and extra monthly payments to see how much interest you could save and how quickly you can pay off your loan.
      </p>

      <p>
      The built-in amortization schedule shows how your loan balance decreases over time, helping you understand exactly where your money goes.
      </p>

      <div className="calculator-grid">

        <Input
          label="Home Price ($)"
          value={homePrice}
          onChange={setHomePrice}
        />

        <Input
          label="Down Payment ($)"
          value={downPayment}
          onChange={setDownPayment}
        />

        <Input
          label="Interest Rate (%)"
          value={interestRate}
          onChange={setInterestRate}
        />

        <Input
          label="Loan Term (Years)"
          value={years}
          onChange={setYears}
        />

        <Input
          label="Extra Monthly Payment ($)"
          value={extraPayment}
          onChange={setExtraPayment}
        />

        <Input
          label="Annual Property Tax ($)"
          value={propertyTax}
          onChange={setPropertyTax}
        />

        <Input
          label="Annual Insurance ($)"
          value={insurance}
          onChange={setInsurance}
        />

        <label>
          <input
            type="checkbox"
            checked={biWeekly}
            onChange={() => setBiWeekly(!biWeekly)}
          />
          Enable Bi-Weekly Payment
        </label>

        <Button text="Calculate" onClick={calculateLoan} />
      </div>

      {result && (
        <div className="result-card">

          <h3>💵 Monthly Payment</h3>
          <p>Loan Only: <strong>${result.basePayment.toFixed(2)}</strong></p>
          <p>Total With Tax & Insurance: <strong>${result.fullMonthlyPayment.toFixed(2)}</strong></p>

          {result.biWeeklyPayment && (
            <p>Bi-Weekly Payment: <strong>${result.biWeeklyPayment.toFixed(2)}</strong></p>
          )}

          <h3>📊 Loan Summary</h3>
          <p>Total Interest: <strong>${result.totalInterest.toFixed(2)}</strong></p>
          <p>Total Paid: <strong>${result.totalPaid.toFixed(2)}</strong></p>
          <p>Loan Payoff Time: <strong>{result.months} months</strong></p>

          <details>
            <summary>View Amortization Schedule</summary>
            <table>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Principal</th>
                  <th>Interest</th>
                  <th>Balance</th>
                </tr>
              </thead>
              <tbody>
                {result.amortization.slice(0, 60).map((row: any) => (
                  <tr key={row.month}>
                    <td>{row.month}</td>
                    <td>${row.principal.toFixed(2)}</td>
                    <td>${row.interest.toFixed(2)}</td>
                    <td>${row.balance.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>Showing first 60 months...</p>
          </details>

        </div>
      )}
    </section>
  );
}
