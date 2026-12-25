import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/achievements", label: "Achievements" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  return (
    <nav className="mx-auto flex h-[88px] max-w-6xl items-center justify-between px-8">
      <Link to="/" className="font-display text-2xl font-semibold text-forest">
        Gihani Wijekoon
      </Link>
      <div className="flex items-center gap-1 text-[15px]">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end
            className={({ isActive }: { isActive: boolean }) =>
              `rounded-full px-4 py-2 ${
                isActive
                  ? "bg-forest text-ivory"
                  : "text-forest hover:bg-pistachio"
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
        <a
          href="/#contact"
          className="ml-2 rounded-full bg-apricot px-5 py-2.5 font-semibold text-forest"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}
