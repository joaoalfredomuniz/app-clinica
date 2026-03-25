import { Heart, Activity, Stethoscope, Microscope, ClipboardList, Video } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Cardiologia Clínica",
    desc: "Avaliação completa da saúde cardiovascular com protocolos modernos e personalizados.",
  },
  {
    icon: Activity,
    title: "Eletrocardiograma",
    desc: "Exame realizado no consultório com resultado imediato e análise detalhada.",
  },
  {
    icon: Stethoscope,
    title: "Check-up Cardíaco",
    desc: "Pacote preventivo completo para monitorar e proteger a saúde do seu coração.",
  },
  {
    icon: Microscope,
    title: "Holter 24h",
    desc: "Monitoramento contínuo do ritmo cardíaco por 24 horas para diagnóstico preciso.",
  },
  {
    icon: ClipboardList,
    title: "Laudos e Relatórios",
    desc: "Documentação médica completa disponível na área do paciente de forma digital.",
  },
  {
    icon: Video,
    title: "Teleconsulta",
    desc: "Atendimento online por videochamada com a mesma qualidade da consulta presencial.",
  },
];

export function ServicesSection() {
  return (
    <section id="servicos" className="py-24 bg-muted/40">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="font-body text-sm font-semibold text-primary uppercase tracking-widest">
            Especialidades
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
            Serviços oferecidos
          </h2>
          <p className="font-body text-muted-foreground text-lg leading-relaxed">
            Atendimento especializado com tecnologia de ponta para cuidar da sua saúde cardiovascular.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="group bg-card border border-border rounded-2xl p-7 shadow-brand-sm hover:shadow-brand-lg hover:-translate-y-1 transition-all duration-300 cursor-default"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="w-12 h-12 rounded-xl gradient-brand flex items-center justify-center mb-5 shadow-brand-sm group-hover:scale-110 transition-transform duration-300">
                <Icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">{title}</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
