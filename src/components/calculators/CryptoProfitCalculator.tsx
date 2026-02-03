import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function CryptoProfitCalculator() {
  const [buyPrice, setBuyPrice] = useState<number>(1000);
  const [sellPrice, setSellPrice] = useState<number>(1200);
  const [amount, setAmount] = useState<number>(1);
  const [fees, setFees] = useState<number>(0);
  const [profit, setProfit] = useState<number | null>(null);

  const calculateProfit = () => {
    const result = (sellPrice - buyPrice) * amount - fees;
    setProfit(Number(result.toFixed(2)));
  };

  return (
    <section id="crypto">
      <h2 className="card-title">🪙 Crypto Profit Calculator</h2>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Calculate your profit or loss from cryptocurrency trades based on buy price,
        sell price, amount, and trading fees.
      </p>
      <p>
        The crypto profit calculator helps you determine profit or loss from your
        cryptocurrency trades. Enter your buy price, sell price, amount of coins and
        trading fees to calculate your total earnings.
        </p>

      <div className="calculator-content">
        <Input label="Buy Price ($)" value={buyPrice} onChange={setBuyPrice} />
        <Input label="Sell Price ($)" value={sellPrice} onChange={setSellPrice} />
        <Input label="Amount of Coins" value={amount} onChange={setAmount} />
        <Input label="Trading Fees ($)" value={fees} onChange={setFees} />

        <Button text="Calculate Profit" onClick={calculateProfit} />
      </div>

      {profit !== null && (
        <div
          style={{
            marginTop: "1rem",
            fontSize: "1.2rem",
            color: profit >= 0 ? "#16a34a" : "#dc2626"
          }}
        >
          {profit >= 0 ? "Profit" : "Loss"}:{" "}
          <strong>${Math.abs(profit).toLocaleString()}</strong>
        </div>
      )}
    </section>
  );
}
