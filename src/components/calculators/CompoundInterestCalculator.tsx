import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import "../../styles/global.css";

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState<number>(1000);
  const [rate, setRate] = useState<number>(5);
  const [years, setYears] = useState<number>(10);
  const [compoundPerYear, setCompoundPerYear] = useState<number>(12);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(0);
  const [inflationRate, setInflationRate] = useState<number>(0);
  const [targetAmount, setTargetAmount] = useState<number>(0);
  const [currency, setCurrency] = useState<string>("USD");

  const [result, setResult] = useState<number | null>(null);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const [interestEarned, setInterestEarned] = useState<number | null>(null);
  const [realValue, setRealValue] = useState<number | null>(null);
  const [yearsToTarget, setYearsToTarget] = useState<number | null>(null);
  const [schedule, setSchedule] = useState<any[]>([]);

  const calculate = () => {
    const r = rate / 100;
    const n = compoundPerYear;
    const t = years;

    // Compound growth for principal
    const compoundGrowth = principal * Math.pow(1 + r / n, n * t);

    // Growth for monthly contributions
    const contributionGrowth =
      monthlyContribution *
      ((Math.pow(1 + r / n, n * t) - 1) / (r / n));

    const total = compoundGrowth + contributionGrowth;

    // Contributions & interest
    const totalInvested = principal + monthlyContribution * 12 * years;
    const earnedInterest = total - totalInvested;

    // Inflation-adjusted value
    const real = total / Math.pow(1 + inflationRate / 100, years);

    // Yearly breakdown
    let balance = principal;
    const yearlyData = [];
    for (let year = 1; year <= years; year++) {
      balance = balance * (1 + r) + monthlyContribution * 12;
      yearlyData.push({ year, balance: Number(balance.toFixed(2)) });
    }

    // Years to target (if provided)
    let yToTarget: number | null = null;
    if (targetAmount > 0) {
      let tempBalance = principal;
      let y = 0;
      while (tempBalance < targetAmount && y < 100) {
        tempBalance = tempBalance * (1 + r) + monthlyContribution * 12;
        y++;
      }
      yToTarget = y;
    }

    setResult(Number(total.toFixed(2)));
    setTotalContributions(Number(totalInvested.toFixed(2)));
    setInterestEarned(Number(earnedInterest.toFixed(2)));
    setRealValue(Number(real.toFixed(2)));
    setSchedule(yearlyData);
    setYearsToTarget(yToTarget);
  };

  const formatCurrency = (value: number | null) =>
    value !== null
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: currency,
        }).format(value)
      : "-";

  return (
    <section id="compound">
      <h2 className="card-title">📈 Advanced Compound Interest Calculator</h2>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Estimate the growth of your investment over time, including monthly contributions,
        inflation-adjusted returns, and time to reach your financial goals.
      </p>

      <p>
        See total contributions vs interest earned, inflation-adjusted value, and a detailed year-by-year breakdown. Ideal for retirement planning, long-term investing, and wealth building strategies.
      </p>

      <div className="calculator-grid">
        <Input label="Initial Amount ($)" value={principal} onChange={setPrincipal} />
        <Input label="Annual Interest Rate (%)" value={rate} onChange={setRate} />
        <Input label="Years" value={years} onChange={setYears} />
        <Input label="Compounds Per Year" value={compoundPerYear} onChange={setCompoundPerYear} />
        <Input label="Monthly Contribution ($)" value={monthlyContribution} onChange={setMonthlyContribution} />
        <Input label="Inflation Rate (%)" value={inflationRate} onChange={setInflationRate} />
        <Input label="Target Amount ($, optional)" value={targetAmount} onChange={setTargetAmount} />

        <div style={{ marginBottom: "1rem" }}>
          <label>Currency:</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={{ marginLeft: "0.5rem" }}>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
        </div>

        <Button text="Calculate" onClick={calculate} />
      </div>

      {result !== null && (
        <div style={{ marginTop: "1.5rem" }} className="result-card">
          <div style={{ fontSize: "1.2rem", color: "#16a34a" }}>
            Final Amount: <strong>{formatCurrency(result)}</strong>
          </div>
          <div style={{ marginTop: "0.5rem", color: "#2563eb" }}>
            Total Contributions: <strong>{formatCurrency(totalContributions)}</strong>
          </div>
          <div style={{ marginTop: "0.5rem", color: "#f97316" }}>
            Interest Earned: <strong>{formatCurrency(interestEarned)}</strong>
          </div>
          <div style={{ marginTop: "0.5rem", color: "#ec4899" }}>
            Inflation-Adjusted Value: <strong>{formatCurrency(realValue)}</strong>
          </div>

          {yearsToTarget !== null && (
            <div style={{ marginTop: "0.5rem", color: "#9333ea" }}>
              Estimated Years to Reach Target: <strong>{yearsToTarget} years</strong>
            </div>
          )}

          {/* Yearly Breakdown Table */}
          <details style={{ marginTop: "1rem" }}>
            <summary>View Year-by-Year Growth</summary>
            <table style={{ width: "100%", marginTop: "0.5rem", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ borderBottom: "1px solid #ccc", padding: "0.3rem" }}>Year</th>
                  <th style={{ borderBottom: "1px solid #ccc", padding: "0.3rem" }}>Balance</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((row) => (
                  <tr key={row.year}>
                    <td style={{ padding: "0.3rem", borderBottom: "1px solid #eee" }}>{row.year}</td>
                    <td style={{ padding: "0.3rem", borderBottom: "1px solid #eee" }}>{formatCurrency(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </div>
      )}
    </section>
  );
}
