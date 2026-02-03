// components/ui/Input.tsx
import "../../styles/Input.css";

interface Props {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

export default function Input({ label, value, onChange }: Props) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <label htmlFor={label} style={{ display: "block", fontWeight: 500 }}>{label}</label>
      <input
      id={label} 
      name={label}
      className="input"
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
