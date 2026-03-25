import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const info = [
  {
    icon: MapPin,
    label: "Endereço",
    value: "Av. Paulista, 1000 — Sala 304\nSão Paulo, SP — CEP 01310-100",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "(11) 4002-8922",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "contato@drjoaosilva.com.br",
  },
  {
    icon: Clock,
    label: "Horários",
    value: "Seg a Sex: 8h – 18h\nSáb: 8h – 12h",
  },
];

export function ContactSection() {
  return (
    <section id="contato" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Info */}
          <div>
            <span className="font-body text-sm font-semibold text-primary uppercase tracking-widest">
              Contato
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-6">
              Como nos encontrar
            </h2>
            <p className="font-body text-muted-foreground text-lg leading-relaxed mb-10">
              Estamos disponíveis para esclarecer dúvidas, agendar consultas ou auxiliar
              no que for preciso. Entre em contato!
            </p>

            <div className="space-y-6">
              {info.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl gradient-brand flex items-center justify-center flex-shrink-0 shadow-brand-sm">
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-sm text-foreground mb-0.5">{label}</p>
                    <p className="font-body text-muted-foreground text-sm whitespace-pre-line">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA card */}
          <div className="bg-card border border-border rounded-3xl p-8 shadow-brand-lg">
            <div className="w-14 h-14 rounded-2xl gradient-brand flex items-center justify-center mb-6 shadow-brand-md">
              <MessageCircle className="w-7 h-7 text-primary-foreground" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">
              Pronto para cuidar da sua saúde?
            </h3>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Agende sua consulta em poucos cliques. Escolha a data, horário e modalidade
              (presencial ou teleconsulta) de forma rápida e prática.
            </p>

            <div className="space-y-3">
              <Link to="/agendar" className="block">
                <Button size="lg" className="w-full gradient-brand border-0 shadow-brand-md font-body font-semibold">
                  Agendar consulta online
                </Button>
              </Link>
              <a
                href="https://wa.me/5511940028922"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full font-body font-semibold border-success/40 hover:bg-success/5 hover:border-success gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-success" />
                  Falar pelo WhatsApp
                </Button>
              </a>
            </div>

            {/* Trust badge */}
            <div className="mt-8 pt-6 border-t border-border flex items-center gap-3 text-xs text-muted-foreground font-body">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <span key={i} className="text-warning">★</span>
                ))}
              </div>
              <span>Mais de 2.800 pacientes atendidos com excelência</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
