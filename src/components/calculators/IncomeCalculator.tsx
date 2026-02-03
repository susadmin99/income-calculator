import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function IncomeCalculator() {
  const [hourlyRate, setHourlyRate] = useState<number>(20);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(40);
  const [monthlyIncome, setMonthlyIncome] = useState<number | null>(null);
  const [yearlyIncome, setYearlyIncome] = useState<number | null>(null);

  const calculateIncome = () => {
    const weekly = hourlyRate * hoursPerWeek;
    const monthly = weekly * 4.33; // average weeks per month
    const yearly = weekly * 52;

    setMonthlyIncome(Number(monthly.toFixed(2)));
    setYearlyIncome(Number(yearly.toFixed(2)));
  };

  return (
    <section id="income">
      <h2 className="card-title">💰 Income Calculator</h2>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Calculate your monthly and yearly income based on your hourly wage and
        weekly working hours.
      </p>
      <p>
        The income calculator estimates monthly and yearly earnings based on hourly wage
        and weekly working hours. This tool is useful for freelancers, part-time workers
        and anyone who wants to understand their income better.
      </p>

    <div className="calculator-content">
      <Input
        label="Hourly Rate ($)"
        value={hourlyRate}
        onChange={setHourlyRate}
      />
      <Input
        label="Hours Per Week"
        value={hoursPerWeek}
        onChange={setHoursPerWeek}
      />

      <Button text="Calculate Income" onClick={calculateIncome} />
    </div>

      {monthlyIncome !== null && yearlyIncome !== null && (
        <div style={{ marginTop: "1rem", fontSize: "1.2rem", color: "#16a34a" }}>
          <p>
            Monthly Income: <strong style={{ color: "#16a34a"}}>${monthlyIncome.toLocaleString()}</strong>
          </p>
          <p>
            Yearly Income: <strong style={{ color: "#16a34a"}}>${yearlyIncome.toLocaleString()}</strong>
          </p>
        </div>
      )}

      <p style={{ marginTop: "1rem" }}>
        This income calculator helps estimate earnings from hourly wages. Results
        are approximate and do not include taxes or deductions.
      </p>
    </section>
  );
}
