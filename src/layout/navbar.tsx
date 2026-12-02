import { ArrowUpRight, Terminal } from "lucide-react";
import Link from "next/link";
import { links } from "@/app/portfolio-data";

const navigation = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="shell nav" aria-label="Main navigation">
        <Link className="brand" href="/">
          <span className="brand-icon"><Terminal size={17} aria-hidden="true" /></span>
          <span>Abdul Basit Khan</span>
        </Link>
        <div className="nav-links">
          {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </div>
        <a className="nav-github" href={links.github} target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
