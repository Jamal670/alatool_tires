import Image from "next/image";
import { Barlow, Saira } from "next/font/google";
import "../styles/coming-soon/ComingSoon.css";

const saira = Saira({
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
  variable: "--font-saira",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
});

export default function Home() {
  return (
    <main className={`cs-page ${saira.variable} ${barlow.variable}`}>
      <Image
        className="cs-logo"
        src="/logo.png"
        alt="Alatool Tires"
        width={600}
        height={185}
        priority
      />
      <h1 className="cs-title">Genuine Tyres, Just a Click Away</h1>
      <p className="cs-label">COMMING SOON</p>
    </main>
  );
}
