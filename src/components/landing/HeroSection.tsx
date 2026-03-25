import { Link } from "react-router-dom";
import { Calendar, ChevronRight, Award, Users, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroDoctorImg from "@/assets/hero-doctor.jpg";

const stats = [
  { icon: Users,  value: "2.800+", label: "Pacientes atendidos" },
  { icon: Award,  value: "15 anos", label: "de experiência" },
  { icon: Star,   value: "4.9",     label: "Avaliação média" },
  { icon: Clock,  value: "24h",     label: "Suporte online" },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-surface" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, hsl(var(--primary)) 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, hsl(var(--brand-300)) 0%, transparent 40%)`,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-body font-semibold mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              CRM-SP 123.456 · Cardiologista
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-up">
              Dr. João Silva
              <span className="block text-gradient mt-1">Cuidando do seu</span>
              <span className="block">coração com dedicação</span>
            </h1>

            <p className="font-body text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg animate-fade-up delay-100">
              Especialista em Cardiologia com 15 anos de experiência. Atendimento
              humanizado, tecnologia de ponta e cuidado personalizado para cada paciente.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up delay-200">
              <Link to="/agendar">
                <Button
                  size="lg"
                  className="gradient-brand border-0 shadow-brand-lg font-body font-semibold gap-2 group"
                >
                  <Calendar className="w-5 h-5" />
                  Agendar Consulta
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="font-body font-semibold border-primary/30 hover:border-primary hover:bg-accent"
                onClick={() => {
                  const el = document.getElementById("sobre");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Conhecer o Dr. João
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-up delay-300">
              {stats.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center p-3 rounded-xl bg-card border border-border shadow-brand-sm hover:shadow-brand-md transition-shadow"
                >
                  <Icon className="w-5 h-5 text-primary mb-1.5" />
                  <span className="font-display font-bold text-lg text-foreground leading-none">{value}</span>
                  <span className="font-body text-xs text-muted-foreground mt-1">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end animate-slide-left">
            <div className="relative">
              {/* Ring animation */}
              <div className="absolute inset-0 rounded-3xl border-2 border-primary/20 scale-105 animate-pulse-ring" />
              <div className="absolute inset-0 rounded-3xl border-2 border-primary/10 scale-110 animate-pulse-ring delay-300" />

              <div className="relative w-80 h-96 sm:w-96 sm:h-[480px] rounded-3xl overflow-hidden shadow-brand-xl">
                <img
                  src={heroDoctorImg}
                  alt="Dr. João Silva — Cardiologista"
                  className="w-full h-full object-cover"
                />
                {/* Overlay card */}
                <div className="absolute bottom-4 left-4 right-4 glass rounded-2xl p-4 shadow-brand-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-brand flex items-center justify-center flex-shrink-0">
                      <span className="font-display font-bold text-primary-foreground text-sm">JS</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-body font-semibold text-foreground text-sm truncate">Dr. João Silva</p>
                      <p className="font-body text-xs text-muted-foreground">Cardiologista · Disponível</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-warning fill-warning" />
                      <span className="font-body font-semibold text-sm">4.9</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
