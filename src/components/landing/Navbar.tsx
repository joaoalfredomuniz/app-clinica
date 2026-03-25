import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Início",       href: "#hero" },
  { label: "Serviços",     href: "#servicos" },
  { label: "Sobre",        href: "#sobre" },
  { label: "Depoimentos",  href: "#depoimentos" },
  { label: "Contato",      href: "#contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-brand-md py-3" : "py-5 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center shadow-brand-sm group-hover:scale-105 transition-transform">
            <Stethoscope className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-xl text-foreground">
            Med<span className="text-gradient">Pro</span>
          </span>
        </Link>

        {/* Desktop nav */}
        {isHome && (
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/cliente">
            <Button variant="ghost" size="sm" className="font-body font-medium">
              Área do Paciente
            </Button>
          </Link>
          <Link to="/agendar">
            <Button size="sm" className="gradient-brand border-0 shadow-brand-sm font-body font-semibold">
              Agendar Consulta
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass border-t border-border mt-1 px-4 py-4 flex flex-col gap-3 animate-fade-in">
          {isHome && navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollTo(item.href)}
              className="text-sm font-medium text-left text-foreground hover:text-primary transition-colors py-1"
            >
              {item.label}
            </button>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-border">
            <Link to="/cliente" onClick={() => setOpen(false)}>
              <Button variant="outline" size="sm" className="w-full font-body">
                Área do Paciente
              </Button>
            </Link>
            <Link to="/agendar" onClick={() => setOpen(false)}>
              <Button size="sm" className="w-full gradient-brand border-0 font-body font-semibold">
                Agendar Consulta
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
