import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

type Currency = {
  code: string;
  symbol: string;
};

const currencies: Currency[] = [
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" }
];

export default function CryptoProfitCalculator() {
  const [buyPrice, setBuyPrice] = useState<number>(1000);
  const [sellPrice, setSellPrice] = useState<number>(1200);
  const [investment, setInvestment] = useState<number>(1000);
  const [feePercent, setFeePercent] = useState<number>(0.1);
  const [targetPrice, setTargetPrice] = useState<number>(1500);
  const [currency, setCurrency] = useState<Currency>(currencies[0]);
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const coins = investment / buyPrice;

    const totalBuy = coins * buyPrice;
    const totalSell = coins * sellPrice;

    const buyFee = totalBuy * (feePercent / 100);
    const sellFee = totalSell * (feePercent / 100);
    const totalFees = buyFee + sellFee;

    const netProfit = totalSell - totalBuy - totalFees;
    const roi = (netProfit / totalBuy) * 100;
    const breakEven = (totalBuy + totalFees) / coins;

    // Target price calculations
    const targetValue = coins * targetPrice;
    const targetProfit = targetValue - totalBuy - totalFees;
    const targetROI = (targetProfit / totalBuy) * 100;

    setResult({
      coins,
      totalBuy,
      totalSell,
      totalFees,
      netProfit,
      roi,
      breakEven,
      targetValue,
      targetProfit,
      targetROI
    });
  };

  return (
    <section id="crypto" className="calculator-wrapper">
      <h2 className="card-title">🪙 Advanced Crypto Profit Calculator</h2>

      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Use this crypto profit calculator to estimate your potential gains or losses before placing a trade.
      </p>

        <p>
        Simply enter your buy price, sell price, investment amount, and trading fees to instantly calculate your net profit, ROI, and break-even price.
        </p>

        <p>
        You can also test different target prices to see how much your portfolio could be worth in the future. This is especially useful for planning exit strategies and understanding how fees impact your real returns.
        </p>

        <p>
          Whether you're trading Bitcoin, Ethereum, or altcoins, this tool helps you make smarter investment decisions.
        </p>

      <div className="calculator-grid">

        <div className="currency-select">
          <label>Currency</label>
          <select
          className="select"
            value={currency.code}
            onChange={(e) =>
              setCurrency(
                currencies.find((c) => c.code === e.target.value)!
              )
            }
          >
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}
              </option>
            ))}
          </select>
        </div>

        <Input
          label={`Buy Price (${currency.symbol})`}
          value={buyPrice}
          onChange={setBuyPrice}
        />

        <Input
          label={`Sell Price (${currency.symbol})`}
          value={sellPrice}
          onChange={setSellPrice}
        />

        <Input
          label={`Investment (${currency.symbol})`}
          value={investment}
          onChange={setInvestment}
        />

        <Input
          label="Trading Fee (%)"
          value={feePercent}
          onChange={setFeePercent}
        />

        <Input
          label={`Target Price (${currency.symbol})`}
          value={targetPrice}
          onChange={setTargetPrice}
        />

        <Button text="Calculate" onClick={calculate} />
      </div>

      {result && (
        <div className="result-card">
          <h3>Results</h3>

          <p>Coins: <strong>{result.coins.toFixed(6)}</strong></p>
          <p>Total Invested: <strong>{currency.symbol}{result.totalBuy.toFixed(2)}</strong></p>
          <p>Total Fees: <strong>{currency.symbol}{result.totalFees.toFixed(2)}</strong></p>

          <p style={{ color: result.netProfit >= 0 ? "#16a34a" : "#dc2626" }}>
            Net Profit: <strong>
              {currency.symbol}{result.netProfit.toFixed(2)}
            </strong>
          </p>

          <p>ROI: <strong>{result.roi.toFixed(2)}%</strong></p>
          <p>Break-even Price: <strong>
            {currency.symbol}{result.breakEven.toFixed(2)}
          </strong></p>

          <hr />

          <h4>🎯 Target Price Scenario</h4>
          <p>Portfolio Value: <strong>
            {currency.symbol}{result.targetValue.toFixed(2)}
          </strong></p>

          <p style={{ color: result.targetProfit >= 0 ? "#16a34a" : "#dc2626" }}>
            Potential Profit: <strong>
              {currency.symbol}{result.targetProfit.toFixed(2)}
            </strong>
          </p>

          <p>Target ROI: <strong>{result.targetROI.toFixed(2)}%</strong></p>
        </div>
      )}
    </section>
  );
}
