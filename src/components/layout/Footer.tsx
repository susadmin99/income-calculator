// components/layout/Footer.tsx
import Container from "./Container";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #e5e7eb", marginTop: "3rem" }}>
      <Container>
        <p style={{ color: "#6b7280", fontSize: "14px" }}>
          © {new Date().getFullYear()} income-calculator.com — Free finance calculators.
        </p>
        <a href="/privacy.html">Privacy Policy</a> | 
        <a href="/disclaimer.html">Disclaimer</a>

      </Container>
    </footer>
  );
}
