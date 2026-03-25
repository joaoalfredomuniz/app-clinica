import { Link } from "react-router-dom";
import { Stethoscope, Instagram, Facebook, Linkedin } from "lucide-react";

export function FooterSection() {
  return (
    <footer className="bg-brand-900 border-t border-brand-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center shadow-brand-sm">
                <Stethoscope className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl text-primary-foreground">
                Med<span className="text-brand-300">Pro</span>
              </span>
            </div>
            <p className="font-body text-brand-300 text-sm leading-relaxed max-w-xs mb-6">
              Plataforma completa para profissionais de saúde e direito. Agendamento,
              área do paciente e gestão administrativa em um só lugar.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-brand-800 hover:bg-primary border border-brand-700/50 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4 text-brand-300 hover:text-primary-foreground" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="font-body font-semibold text-sm text-primary-foreground mb-4">Navegação</p>
            <ul className="space-y-2.5">
              {["Serviços", "Sobre", "Depoimentos", "Contato"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="font-body text-sm text-brand-300 hover:text-primary-foreground transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-body font-semibold text-sm text-primary-foreground mb-4">Acesso</p>
            <ul className="space-y-2.5">
              <li><Link to="/agendar" className="font-body text-sm text-brand-300 hover:text-primary-foreground transition-colors">Agendar consulta</Link></li>
              <li><Link to="/cliente" className="font-body text-sm text-brand-300 hover:text-primary-foreground transition-colors">Área do paciente</Link></li>
              <li><Link to="/admin" className="font-body text-sm text-brand-300 hover:text-primary-foreground transition-colors">Admin</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-brand-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-brand-400">
            © 2024 Dr. João Silva — Todos os direitos reservados
          </p>
          <p className="font-body text-xs text-brand-500">
            Plataforma por{" "}
            <span className="text-brand-300 font-semibold">MedPro</span>{" "}
            · White Label
          </p>
        </div>
      </div>
    </footer>
  );
}
