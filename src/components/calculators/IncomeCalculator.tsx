import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function IncomeCalculator() {
  const [hourlyRate, setHourlyRate] = useState<number>(20);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(40);
  const [overtimeHours, setOvertimeHours] = useState<number>(0);
  const [overtimeMultiplier, setOvertimeMultiplier] = useState<number>(1.5);
  const [taxRate, setTaxRate] = useState<number>(20);
  const [unpaidWeeks, setUnpaidWeeks] = useState<number>(0);

  const [result, setResult] = useState<any>(null);

  const calculateIncome = () => {
    const regularWeekly = hourlyRate * hoursPerWeek;
    const overtimeWeekly =
      hourlyRate * overtimeMultiplier * overtimeHours;

    const totalWeekly = regularWeekly + overtimeWeekly;

    const yearlyGross = totalWeekly * (52 - unpaidWeeks);
    const monthlyGross = yearlyGross / 12;

    const taxes = yearlyGross * (taxRate / 100);
    const yearlyNet = yearlyGross - taxes;
    const monthlyNet = yearlyNet / 12;
    const weeklyNet = yearlyNet / (52 - unpaidWeeks);

    setResult({
      regularWeekly,
      overtimeWeekly,
      totalWeekly,
      yearlyGross,
      monthlyGross,
      yearlyNet,
      monthlyNet,
      weeklyNet,
      taxes
    });
  };

  return (
    <section id="income">
      <h2 className="card-title">💰 Advanced Income Calculator</h2>

      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        This income calculator helps you estimate your real earnings based on your hourly wage, overtime, taxes, and unpaid time off.
      </p>

      <p>
      Enter your hourly rate and weekly working hours to see your gross and net income breakdown — including monthly and yearly totals. You can also add overtime pay, tax rate, and unpaid weeks to get a more accurate picture of your take-home pay.
      </p>

      <p>
      This tool is ideal for freelancers, part-time workers, and employees who want to better understand their salary and plan their budget effectively.
      </p>

      <div className="calculator-grid">

        <Input
          label="Hourly Rate ($)"
          value={hourlyRate}
          onChange={setHourlyRate}
        />

        <Input
          label="Regular Hours Per Week"
          value={hoursPerWeek}
          onChange={setHoursPerWeek}
        />

        <Input
          label="Overtime Hours Per Week"
          value={overtimeHours}
          onChange={setOvertimeHours}
        />

        <Input
          label="Overtime Multiplier (e.g. 1.5)"
          value={overtimeMultiplier}
          onChange={setOvertimeMultiplier}
        />

        <Input
          label="Tax Rate (%)"
          value={taxRate}
          onChange={setTaxRate}
        />

        <Input
          label="Unpaid Weeks Per Year"
          value={unpaidWeeks}
          onChange={setUnpaidWeeks}
        />

        <Button text="Calculate Income" onClick={calculateIncome} />
      </div>

      {result && (
        <div className="result-card">

          <h3>📊 Gross Income</h3>
          <p>Weekly: <strong>${result.totalWeekly.toFixed(2)}</strong></p>
          <p>Monthly: <strong>${result.monthlyGross.toFixed(2)}</strong></p>
          <p>Yearly: <strong>${result.yearlyGross.toFixed(2)}</strong></p>

          <h3>💸 Taxes</h3>
          <p>Yearly Taxes Paid: <strong>${result.taxes.toFixed(2)}</strong></p>

          <h3>✅ Net Income (After Tax)</h3>
          <p>Weekly: <strong>${result.weeklyNet.toFixed(2)}</strong></p>
          <p>Monthly: <strong>${result.monthlyNet.toFixed(2)}</strong></p>
          <p>Yearly: <strong>${result.yearlyNet.toFixed(2)}</strong></p>
        </div>
      )}
    </section>
  );
}
