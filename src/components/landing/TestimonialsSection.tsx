import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria Fernanda S.",
    initials: "MF",
    role: "Paciente há 5 anos",
    rating: 5,
    text: "O Dr. João é excepcional. Além de ser extremamente competente, tem uma forma de explicar as coisas que nos faz sentir tranquilos. A plataforma de agendamento é muito prática!",
  },
  {
    name: "Roberto Almeida",
    initials: "RA",
    role: "Paciente há 3 anos",
    rating: 5,
    text: "Atendimento de altíssimo nível. Consegui todos os meus exames e laudos diretamente na área do paciente, sem precisar ligar para o consultório. Muito eficiente.",
  },
  {
    name: "Ana Carolina M.",
    initials: "AC",
    role: "Paciente há 2 anos",
    rating: 5,
    text: "Fiz a teleconsulta e foi incrível. Mesmo à distância, a atenção e o cuidado do Dr. João são os mesmos. Super recomendo para quem não pode comparecer presencialmente.",
  },
  {
    name: "Carlos Eduardo B.",
    initials: "CE",
    role: "Paciente há 7 anos",
    rating: 5,
    text: "Confio plenamente no diagnóstico e tratamento indicado. Melhorei muito minha qualidade de vida seguindo as orientações. Profissional exemplar.",
  },
  {
    name: "Sônia Aparecida",
    initials: "SA",
    role: "Paciente há 4 anos",
    rating: 5,
    text: "Consultório organizado, equipe simpática e o doutor é muito atencioso. Gosto muito da comodidade de agendar pelo site a qualquer hora.",
  },
  {
    name: "Paulo Henrique R.",
    initials: "PH",
    role: "Paciente há 1 ano",
    rating: 5,
    text: "Fui encaminhado por outro médico e desde a primeira consulta me senti em ótimas mãos. Atendimento ágil, sem espera, e muito didático nas explicações.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-24 bg-brand-900 relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 10% 50%, hsl(var(--brand-400)) 0%, transparent 50%),
                            radial-gradient(circle at 90% 20%, hsl(var(--brand-300)) 0%, transparent 40%)`,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="font-body text-sm font-semibold text-brand-300 uppercase tracking-widest">
            Depoimentos
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mt-3 mb-4">
            O que os pacientes dizem
          </h2>
          <p className="font-body text-brand-200 text-lg leading-relaxed">
            A satisfação dos nossos pacientes é o nosso maior reconhecimento.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ name, initials, role, rating, text }) => (
            <div
              key={name}
              className="bg-brand-800/60 border border-brand-700/40 rounded-2xl p-6 backdrop-blur-sm hover:bg-brand-700/40 transition-colors group"
            >
              <Quote className="w-8 h-8 text-brand-400 mb-4 group-hover:text-primary transition-colors" />
              <p className="font-body text-brand-100 text-sm leading-relaxed mb-6">{text}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-brand flex items-center justify-center flex-shrink-0">
                  <span className="font-display font-bold text-primary-foreground text-xs">{initials}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body font-semibold text-primary-foreground text-sm">{name}</p>
                  <p className="font-body text-xs text-brand-300">{role}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-warning fill-warning" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
