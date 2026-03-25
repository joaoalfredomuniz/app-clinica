import { GraduationCap, Award, Building2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroDoctorImg from "@/assets/hero-doctor.jpg";

const credentials = [
  { icon: GraduationCap, text: "Graduação em Medicina — USP" },
  { icon: GraduationCap, text: "Residência em Cardiologia — InCor" },
  { icon: Award,         text: "Fellow da Sociedade Brasileira de Cardiologia" },
  { icon: Building2,     text: "Hospital Sírio-Libanês · Hospital Albert Einstein" },
];

const highlights = [
  "Atendimento humanizado e personalizado",
  "Equipamentos de última geração",
  "Resultados de exames digitais na área do paciente",
  "Teleconsulta disponível",
];

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image column */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-brand-xl max-w-md mx-auto">
              <img
                src={heroDoctorImg}
                alt="Dr. João Silva"
                loading="lazy"
                width={800}
                height={1000}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-transparent" />
            </div>

            {/* Floating credentials */}
            <div className="absolute -right-4 top-8 glass rounded-2xl p-5 shadow-brand-lg max-w-xs hidden lg:block">
              <p className="font-body text-xs font-semibold text-primary uppercase tracking-wide mb-3">Formação</p>
              {credentials.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-2 mb-2 last:mb-0">
                  <Icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span className="font-body text-xs text-foreground">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Text column */}
          <div>
            <span className="font-body text-sm font-semibold text-primary uppercase tracking-widest">
              Sobre o médico
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-6 leading-tight">
              15 anos dedicados à saúde cardiovascular
            </h2>
            <p className="font-body text-muted-foreground text-lg leading-relaxed mb-6">
              Formado pela Universidade de São Paulo com residência no Instituto do Coração
              (InCor), o Dr. João Silva acredita que cada paciente é único e merece um
              cuidado personalizado.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Com uma abordagem que une tecnologia de ponta à medicina humanizada, o Dr. João
              dedica-se a oferecer diagnósticos precisos e tratamentos eficazes, sempre com
              foco no bem-estar integral dos seus pacientes.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-10">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 font-body text-sm text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                  {h}
                </li>
              ))}
            </ul>

            <Link to="/agendar">
              <Button size="lg" className="gradient-brand border-0 shadow-brand-md font-body font-semibold">
                Agendar minha consulta
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
