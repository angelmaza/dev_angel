import { Ubuntu } from "next/font/google";

// Ubuntu, la fuente de Mint
const fuenteUbuntu = Ubuntu({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--fuente-mint",
});

export default function LayoutMtg({ children }: { children: React.ReactNode }) {
  return <div className={`${fuenteUbuntu.variable} escritorio-mint`}>{children}</div>;
}
