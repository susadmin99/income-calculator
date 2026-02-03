import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(10000);
  const [interestRate, setInterestRate] = useState<number>(5);
  const [years, setYears] = useState<number>(5);
  const [monthlyPayment, setMonthlyPayment] = useState<number | null>(null);

  const calculateLoan = () => {
    const r = interestRate / 100 / 12; // monthly interest rate
    const n = years * 12; // total months

    if (r === 0) {
      setMonthlyPayment(Number((loanAmount / n).toFixed(2)));
      return;
    }

    const payment =
      (loanAmount * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);

    setMonthlyPayment(Number(payment.toFixed(2)));
  };

  return (
    <section id="loan">
      <h2 className="card-title">🏦 Loan Calculator</h2>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Calculate your monthly loan payment based on loan amount, interest rate,
        and loan term.
      </p>

      <p>
        The loan calculator allows you to estimate your monthly loan payments based on
        loan amount, interest rate and loan term. It is useful for personal loans,
        mortgages and car loans. Understanding your monthly payment helps you plan
        your budget and avoid financial stress.
        </p>

      <div className="calculator-content">
        <Input
          label="Loan Amount ($)"
          value={loanAmount}
          onChange={setLoanAmount}
        />
        <Input
          label="Annual Interest Rate (%)"
          value={interestRate}
          onChange={setInterestRate}
        />
        <Input
          label="Loan Term (Years)"
          value={years}
          onChange={setYears}
        />

        <Button text="Calculate Monthly Payment" onClick={calculateLoan} />
      </div>

      {monthlyPayment !== null && (
        <div style={{ marginTop: "1rem", fontSize: "1.2rem", color: "#16a34a" }}>
          Monthly Payment:{" "}
          <strong>${monthlyPayment.toLocaleString()}</strong>
        </div>
      )}
    </section>
  );
}
