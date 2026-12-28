"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/design", label: "Design" },
  { href: "/electronics", label: "Electronics" },
  { href: "/simulation", label: "ROS 2 & RViz" },
  { href: "/results", label: "Results" },
  { href: "/paper", label: "Paper Draft" },
  { href: "/paper-guide", label: "Paper Guide" },
  { href: "/team", label: "Team" },
];

export default function Nav() {
  const pathname = usePathname();
  if (pathname === "/paper") return null;
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link className="brand" href="/">
          Hand <span>Exoskeleton</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="nav-links">
            {links.map((l) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link href={l.href} className={active ? "active" : ""}>
                    {l.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a href="https://github.com/rahat728/exoskeleton" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
