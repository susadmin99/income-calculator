import Card from "../components/ui/Card";
import CompoundInterestCalculator from "../components/calculators/CompoundInterestCalculator";
import LoanCalculator from "../components/calculators/LoanCalculator";
import CryptoProfitCalculator from "../components/calculators/CryptoProfitCalculator";
import SavingsGoalCalculator from "../components/calculators/SavingsGoalCalculator";
import InflationCalculator from "../components/calculators/InflationCalculator";
import IncomeCalculator from "../components/calculators/IncomeCalculator";
import { Helmet } from "react-helmet-async";
import "../styles/Home.css";

export default function Home() {
  return (
    <>
    <Helmet>
        <title>Income Calculator | Free Finance & Profit Calculators Online</title>

        <meta
            name="description"
            content="Free online income and finance calculators including compound interest, loan payments, crypto profit, savings goal and inflation calculators."
        />

        {/* Open Graph */}
        <meta property="og:title" content="Income Calculator - Free Finance Tools" />
        <meta
            property="og:description"
            content="Use free finance calculators to calculate compound interest, loans, crypto profit, savings goals and inflation."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://income-calculator.com" />
        <meta property="og:image" content="https://income-calculator.com/og-image.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Income Calculator - Free Finance Tools" />
        <meta
            name="twitter:description"
            content="Free finance calculators for compound interest, loans, crypto profit and savings goals."
        />
    </Helmet>

    <main className="main">
      <section style={{ padding: "2rem 0", textAlign: "center" }}>
        <h1>Free Income & Finance Calculators</h1>
        <p>
          Welcome to Income Calculator — a free online finance calculator website that helps you calculate interest, loans, crypto profits and savings goals.
        </p>
      </section>

      <div className="calculator-grid">
        <Card>
          <div className="section">
              <IncomeCalculator />
          </div>
        </Card>

        <Card>
          <div className="section">
              <LoanCalculator />
          </div>
        </Card>

        <Card>
          <div className="section">
              <CryptoProfitCalculator />
          </div>
        </Card>

        <Card>
          <div className="section">
              <CompoundInterestCalculator />
          </div>
        </Card>

        <Card>
          <div className="section">
              <SavingsGoalCalculator />
          </div>
        </Card>

        <Card>
          <div className="section">
              <InflationCalculator />
          </div>
        </Card>
      </div>

      <hr />

    <section style={{ marginTop: "3rem" }}>
        <h2>Frequently Asked Questions</h2>

        <h3>Are these calculators free?</h3>
        <p>Yes, all calculators on income-calculator.com are completely free to use.</p>

        <h3>Are the results accurate?</h3>
        <p>
            The calculators provide estimates based on the values you enter. They should
            be used for educational purposes only and not financial advice.
        </p>

        <h3>Can I use this for investment planning?</h3>
        <p>
            These tools help with basic financial planning, but always consult a
            professional advisor for important financial decisions.
        </p>
    </section>

    </main>
    </>
  );
}
