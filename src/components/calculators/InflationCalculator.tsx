import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function InflationCalculator() {
  const [amount, setAmount] = useState<number>(1000);
  const [inflationRate, setInflationRate] = useState<number>(3);
  const [years, setYears] = useState<number>(10);
  const [compounding, setCompounding] = useState<"yearly" | "monthly">("yearly");

  const [futureValue, setFutureValue] = useState<number | null>(null);
  const [purchasingPowerLoss, setPurchasingPowerLoss] = useState<number | null>(null);
  const [requiredFutureAmount, setRequiredFutureAmount] = useState<number | null>(null);
  const [yearlyBreakdown, setYearlyBreakdown] = useState<
    { year: number; value: number }[]
  >([]);

  const calculateInflation = () => {
    const r = inflationRate / 100;

    let periods = years;
    let ratePerPeriod = r;

    if (compounding === "monthly") {
      periods = years * 12;
      ratePerPeriod = r / 12;
    }

    const value = amount * Math.pow(1 + ratePerPeriod, periods);
    const roundedValue = Number(value.toFixed(2));

    const loss = roundedValue - amount;

    setFutureValue(roundedValue);
    setPurchasingPowerLoss(Number(loss.toFixed(2)));
    setRequiredFutureAmount(roundedValue);

    // Yearly breakdown (always yearly for simplicity)
    const breakdown = [];
    for (let i = 1; i <= years; i++) {
      const yearlyValue = amount * Math.pow(1 + r, i);
      breakdown.push({
        year: i,
        value: Number(yearlyValue.toFixed(2)),
      });
    }

    setYearlyBreakdown(breakdown);
  };

  return (
    <section id="inflation">
      <h2 className="card-title">🔥 Advanced Inflation Calculator</h2>

      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Inflation reduces the purchasing power of money over time. This advanced inflation calculator helps you calculate the future value of money, the loss of purchasing power, and how much money you will need in the future to maintain today’s lifestyle.
      </p>

      <p>
      Enter your current amount, expected inflation rate, and number of years. The calculator will show:
      <ul style={{marginLeft: "1rem"}}>
        <li>
          Future value adjusted for inflation
        </li>
        <li>
          Total purchasing power loss
        </li>
        <li>
          Required future amount to keep the same buying power
        </li>
        <li>
          A year-by-year inflation breakdown
        </li>
      </ul>
      </p>

      <p>
        Calculate future value, purchasing power loss, and inflation impact over time.
      </p>

      <div className="calculator-content">
        <Input
          label="Current Amount ($)"
          value={amount}
          onChange={setAmount}
        />

        <Input
          label="Inflation Rate (%)"
          value={inflationRate}
          onChange={setInflationRate}
        />

        <Input label="Years" value={years} onChange={setYears} />

        <div style={{ marginBottom: "1rem" }}>
          <label>Compounding:</label>
          <select
          className="select"
            value={compounding}
            onChange={(e) =>
              setCompounding(e.target.value as "yearly" | "monthly")
            }
            style={{ marginLeft: "0.5rem" }}
          >
            <option value="yearly">Yearly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        <Button text="Calculate Inflation Impact" onClick={calculateInflation} />
      </div>

      {futureValue !== null && (
        <div style={{ marginTop: "1.5rem" }}>
          <div style={{ fontSize: "1.2rem", color: "#16a34a" }}>
            Future Value Needed:{" "}
            <strong>${futureValue.toLocaleString()}</strong>
          </div>

          <div style={{ marginTop: "0.5rem" }}>
            Purchasing Power Loss:{" "}
            <strong>${purchasingPowerLoss?.toLocaleString()}</strong>
          </div>

          <div style={{ marginTop: "0.5rem" }}>
            To maintain today’s buying power of{" "}
            <strong>${amount.toLocaleString()}</strong>, you will need{" "}
            <strong>${requiredFutureAmount?.toLocaleString()}</strong> in{" "}
            {years} years.
          </div>

          {/* Yearly Breakdown */}
          <div style={{ marginTop: "1.5rem" }}>
            <h3>Year-by-Year Inflation Impact</h3>
            <ul style={{ maxHeight: "200px", overflowY: "auto" }}>
              {yearlyBreakdown.map((item) => (
                <li key={item.year}>
                  Year {item.year}: ${item.value.toLocaleString()}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
