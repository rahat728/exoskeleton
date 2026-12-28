"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/paper") return null;
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p style={{ fontWeight: 700, color: "var(--ink)", marginBottom: 6 }}>
            Flex-Sensor Hand Exoskeleton
          </p>
          <p>
            Group 05 · MTE 4108 Sessional on Design of Mechatronics System · Department of
            Mechatronics Engineering, KUET
          </p>
          <p className="mt-8">Supervised by Dr. Asief Javed &amp; Mahib Tanvir</p>
        </div>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/results">Results</Link>
          <Link href="/team">Team</Link>
          <a href="https://github.com/rahat728/exoskeleton" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
