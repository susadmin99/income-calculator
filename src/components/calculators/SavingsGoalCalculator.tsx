import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function SavingsGoalCalculator() {
  const [goalAmount, setGoalAmount] = useState<number>(10000);
  const [monthlySavings, setMonthlySavings] = useState<number>(500);
  const [monthsNeeded, setMonthsNeeded] = useState<number | null>(null);

  const calculateSavingsTime = () => {
    if (monthlySavings <= 0) return;

    const months = goalAmount / monthlySavings;
    setMonthsNeeded(Number(months.toFixed(1)));
  };

  return (
    <section id="savings">
      <h2 className="card-title">💾 Savings Goal Calculator</h2>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Find out how many months it will take to reach your savings goal based on
        your monthly contributions.
      </p>
      <p>
        The savings goal calculator shows how long it will take to reach your financial
        goal based on how much you save each month. This tool is useful for planning
        vacations, emergency funds or large purchases.
        </p>

      <div className="calculator-content">
        <Input
          label="Savings Goal ($)"
          value={goalAmount}
          onChange={setGoalAmount}
        />
        <Input
          label="Monthly Savings ($)"
          value={monthlySavings}
          onChange={setMonthlySavings}
        />

        <Button text="Calculate Time to Goal" onClick={calculateSavingsTime} />
      </div>

      {monthsNeeded !== null && (
        <div style={{ marginTop: "1rem", fontSize: "1.2rem", color: "#16a34a" }}>
          You will reach your goal in{" "}
          <strong>{monthsNeeded}</strong> months.
        </div>
      )}
    </section>
  );
}
