import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function SavingsGoalCalculator() {
  const [goalAmount, setGoalAmount] = useState<number>(10000);
  const [monthlySavings, setMonthlySavings] = useState<number>(500);
  const [startingAmount, setStartingAmount] = useState<number>(0);
  const [interestRate, setInterestRate] = useState<number>(3);
  const [result, setResult] = useState<any>(null);

  const calculateSavingsTime = () => {
    if (monthlySavings <= 0) return;

    const monthlyRate = interestRate / 100 / 12;

    let balance = startingAmount;
    let months = 0;
    let totalContributions = 0;

    while (balance < goalAmount && months < 1000) {
      balance += monthlySavings;
      totalContributions += monthlySavings;
      balance += balance * monthlyRate;
      months++;
    }

    const totalInterest = balance - totalContributions - startingAmount;

    setResult({
      months,
      finalBalance: balance,
      totalContributions,
      totalInterest
    });
  };

  return (
    <section id="savings">
      <h2 className="card-title">💾 Advanced Savings Goal Calculator</h2>

      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Use this savings goal calculator to find out how long it will take to reach your financial target.
      </p>

      <p>
      Enter your goal amount, current savings, monthly contributions, and expected interest rate to estimate when you will reach your goal. The calculator also shows how much of your final balance comes from your own contributions and how much comes from earned interest.
      </p>

      <p>
      This tool is ideal for planning an emergency fund, vacation savings, a down payment, or any long-term financial goal.
      </p>

      <div className="calculator-grid">

        <Input
          label="Savings Goal ($)"
          value={goalAmount}
          onChange={setGoalAmount}
        />

        <Input
          label="Current Savings ($)"
          value={startingAmount}
          onChange={setStartingAmount}
        />

        <Input
          label="Monthly Savings ($)"
          value={monthlySavings}
          onChange={setMonthlySavings}
        />

        <Input
          label="Annual Interest Rate (%)"
          value={interestRate}
          onChange={setInterestRate}
        />

        <Button text="Calculate Savings Plan" onClick={calculateSavingsTime} />
      </div>

      {result && (
        <div className="result-card">

          <h3>📅 Time to Reach Goal</h3>
          <p><strong>{result.months}</strong> months</p>

          <h3>💰 Savings Breakdown</h3>
          <p>Total Contributions: <strong>${result.totalContributions.toFixed(2)}</strong></p>
          <p>Total Interest Earned: <strong>${result.totalInterest.toFixed(2)}</strong></p>
          <p>Final Balance: <strong>${result.finalBalance.toFixed(2)}</strong></p>

        </div>
      )}
    </section>
  );
}
