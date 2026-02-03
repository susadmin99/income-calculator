import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function InflationCalculator() {
  const [amount, setAmount] = useState<number>(1000);
  const [inflationRate, setInflationRate] = useState<number>(3);
  const [years, setYears] = useState<number>(10);
  const [futureValue, setFutureValue] = useState<number | null>(null);

  const calculateInflation = () => {
    const r = inflationRate / 100;
    const value = amount * Math.pow(1 + r, years);
    setFutureValue(Number(value.toFixed(2)));
  };

  return (
    <section id="inflation">
      <h2 className="card-title">🔥 Inflation Calculator</h2>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Calculate the future value of money based on inflation rate and number of years.
      </p>
      <p>
        The inflation calculator estimates the future value of money based on inflation
        rate and number of years. It helps you understand how purchasing power changes
        over time.
        </p>

      <div className="calculator-content">
        <Input label="Current Amount ($)" value={amount} onChange={setAmount} />
        <Input
          label="Inflation Rate (%)"
          value={inflationRate}
          onChange={setInflationRate}
        />
        <Input label="Years" value={years} onChange={setYears} />

        <Button text="Calculate Future Value" onClick={calculateInflation} />
      </div>

      {futureValue !== null && (
        <div style={{ marginTop: "1rem", fontSize: "1.2rem", color: "#16a34a" }}>
          Future Value: <strong>${futureValue.toLocaleString()}</strong>
        </div>
      )}
    </section>
    
  );
}
