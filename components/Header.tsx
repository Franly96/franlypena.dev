import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="animate-rise flex items-center justify-between pt-7">
      <div className="font-mono text-sm text-muted">
        franly<span className="text-accent-fg">.dev</span>
      </div>
      <nav className="flex items-center gap-5">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-[15px] font-medium text-muted no-underline transition-colors hover:text-accent-fg"
          >
            {link.label}
          </a>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
