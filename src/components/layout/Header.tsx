import { useState, useEffect } from "react";
import "../../styles/Header.css";

const sections = [
  { id: "income", label: "Income" },
  { id: "compound", label: "Compound" },
  { id: "loan", label: "Loan" },
  { id: "crypto", label: "Crypto" },
  { id: "savings", label: "Savings" },
  { id: "inflation", label: "Inflation" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  return (
    <header className="header">
      <div className="logo">Income Calculator</div>

      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={() => setMenuOpen(false)}
          >
            {s.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button className="theme-toggle" onClick={toggleDarkMode}>
          {darkMode ? "☀️" : "🌙"}
        </button>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
