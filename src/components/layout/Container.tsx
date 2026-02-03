// components/layout/Container.tsx
import type { ReactNode } from "react";
import "../../styles/Header.css";

interface Props {
  children: ReactNode;
}

export default function Container({ children }: Props) {
  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "1rem" }}>
      {children}
    </div>
  );
}
