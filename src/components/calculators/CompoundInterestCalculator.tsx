import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import "../../styles/global.css";

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState<number>(1000);
  const [rate, setRate] = useState<number>(5);
  const [years, setYears] = useState<number>(10);
  const [compoundPerYear, setCompoundPerYear] = useState<number>(12);
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const r = rate / 100;
    const amount =
      principal * Math.pow(1 + r / compoundPerYear, compoundPerYear * years);

    setResult(Number(amount.toFixed(2)));
  };

  return (
    <section id="compound">
      <h2 className="card-title">📈 Compound Interest Calculator</h2>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Calculate how your investment grows over time using compound interest.
      </p>

        <p>
        The compound interest calculator helps you estimate the future value of your
        savings or investment. By entering the initial amount, interest rate, number
        of years and compounding frequency, you can see how your money grows over time.
        </p>

        <p>
        Compound interest is commonly used for savings accounts, retirement funds,
        and long-term investments. The earlier you start investing, the more benefit
        you gain from compounding.
        </p>

      <div className="calculator-content">
        <Input label="Initial Amount ($)" value={principal} onChange={setPrincipal} />
        <Input label="Interest Rate (%)" value={rate} onChange={setRate} />
        <Input label="Years" value={years} onChange={setYears} />
        <Input
          label="Compounds Per Year"
          value={compoundPerYear}
          onChange={setCompoundPerYear}
        />
        <Button text="Calculate" onClick={calculate} />
      </div>

      {result !== null && (
        <div style={{ marginTop: "1rem", fontSize: "1.2rem", color: "#16a34a" }}>
          Final Amount: <strong>${result.toLocaleString()}</strong>
        </div>
      )}
    </section>
  );
}
