import { useState } from "react";
import { Calendar, Clock, User, Phone, Mail, Video, MapPin, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/components/landing/Navbar";

const DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MONTHS = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];

const timeSlots = [
  "08:00","08:30","09:00","09:30","10:00","10:30",
  "11:00","11:30","14:00","14:30","15:00","15:30",
  "16:00","16:30","17:00","17:30",
];

const unavailable = [2, 5, 9, 12, 14]; // slot indices unavailable

type Mode = "presencial" | "teleconsulta";
type Step = 1 | 2 | 3;

function buildCalendar(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const days  = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(first).fill(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  return cells;
}

export default function AgendarPage() {
  const today = new Date();
  const [step, setStep]             = useState<Step>(1);
  const [mode, setMode]             = useState<Mode>("presencial");
  const [year, setYear]             = useState(today.getFullYear());
  const [month, setMonth]           = useState(today.getMonth());
  const [selectedDay, setDay]       = useState<number | null>(null);
  const [selectedSlot, setSlot]     = useState<string | null>(null);
  const [form, setForm]             = useState({ name: "", phone: "", email: "" });

  const cells = buildCalendar(year, month);

  const prevMonth = () => {
    if (month === 0) { setYear(y => y - 1); setMonth(11); }
    else setMonth(m => m - 1);
    setDay(null); setSlot(null);
  };
  const nextMonth = () => {
    if (month === 11) { setYear(y => y + 1); setMonth(0); }
    else setMonth(m => m + 1);
    setDay(null); setSlot(null);
  };

  const isPast = (d: number) => new Date(year, month, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate());

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />

      <div className="pt-28 pb-20 container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Agendar Consulta
          </h1>
          <p className="font-body text-muted-foreground">
            Dr. João Silva — Cardiologista
          </p>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {([1, 2, 3] as Step[]).map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-body font-semibold transition-all ${
                step >= s ? "gradient-brand text-primary-foreground shadow-brand-sm" : "bg-muted text-muted-foreground"
              }`}>
                {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
              </div>
              <span className={`hidden sm:block text-xs font-body ${step >= s ? "text-primary font-semibold" : "text-muted-foreground"}`}>
                {s === 1 ? "Modalidade & Data" : s === 2 ? "Horário" : "Seus dados"}
              </span>
              {s < 3 && <ChevronRight className="w-4 h-4 text-muted-foreground mx-1" />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-brand-md animate-fade-up">
            {/* Mode selector */}
            <h2 className="font-display text-xl font-bold text-foreground mb-5">Escolha a modalidade</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {([
                { id: "presencial" as Mode, icon: MapPin,  label: "Presencial", sub: "Av. Paulista, 1000 — Sala 304" },
                { id: "teleconsulta" as Mode, icon: Video, label: "Teleconsulta", sub: "Atendimento por videochamada" },
              ]).map(({ id, icon: Icon, label, sub }) => (
                <button
                  key={id}
                  onClick={() => setMode(id)}
                  className={`flex items-start gap-4 p-5 rounded-2xl border-2 transition-all text-left ${
                    mode === id
                      ? "border-primary bg-accent shadow-brand-sm"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${mode === id ? "gradient-brand" : "bg-muted"}`}>
                    <Icon className={`w-5 h-5 ${mode === id ? "text-primary-foreground" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-foreground">{label}</p>
                    <p className="font-body text-xs text-muted-foreground mt-0.5">{sub}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Calendar */}
            <h2 className="font-display text-xl font-bold text-foreground mb-5">Escolha a data</h2>
            <div className="select-none">
              <div className="flex items-center justify-between mb-4">
                <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-muted transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="font-body font-semibold text-foreground">
                  {MONTHS[month]} {year}
                </span>
                <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-muted transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-7 mb-2">
                {DAYS.map(d => (
                  <div key={d} className="text-center text-xs font-body font-semibold text-muted-foreground py-2">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {cells.map((d, i) => {
                  if (!d) return <div key={i} />;
                  const past    = isPast(d);
                  const weekend = [0, 6].includes(new Date(year, month, d).getDay());
                  const disabled = past || weekend;
                  const selected = selectedDay === d;
                  return (
                    <button
                      key={i}
                      disabled={disabled}
                      onClick={() => { setDay(d); setSlot(null); }}
                      className={`aspect-square rounded-xl text-sm font-body font-medium transition-all ${
                        selected
                          ? "gradient-brand text-primary-foreground shadow-brand-sm"
                          : disabled
                          ? "text-muted-foreground/40 cursor-not-allowed"
                          : "hover:bg-accent hover:text-accent-foreground"
                      }`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <Button
                size="lg"
                disabled={!selectedDay}
                onClick={() => setStep(2)}
                className="gradient-brand border-0 shadow-brand-md font-body font-semibold"
              >
                Continuar
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-brand-md animate-fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center shadow-brand-sm">
                <Clock className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">Escolha o horário</h2>
                <p className="font-body text-sm text-muted-foreground">
                  {selectedDay}/{month + 1}/{year} · {mode === "presencial" ? "Presencial" : "Teleconsulta"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {timeSlots.map((slot, i) => {
                const busy = unavailable.includes(i);
                return (
                  <button
                    key={slot}
                    disabled={busy}
                    onClick={() => setSlot(slot)}
                    className={`py-3 px-2 rounded-xl border text-sm font-body font-semibold transition-all ${
                      selectedSlot === slot
                        ? "gradient-brand border-primary text-primary-foreground shadow-brand-sm"
                        : busy
                        ? "bg-muted/50 border-border text-muted-foreground/40 cursor-not-allowed line-through"
                        : "border-border bg-background hover:border-primary hover:bg-accent"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex justify-between">
              <Button variant="outline" size="lg" onClick={() => setStep(1)} className="font-body">
                <ChevronLeft className="w-4 h-4 mr-1" /> Voltar
              </Button>
              <Button
                size="lg"
                disabled={!selectedSlot}
                onClick={() => setStep(3)}
                className="gradient-brand border-0 shadow-brand-md font-body font-semibold"
              >
                Continuar <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-brand-md animate-fade-up">
            <h2 className="font-display text-xl font-bold text-foreground mb-6">Seus dados</h2>

            {/* Summary */}
            <div className="flex flex-wrap gap-3 mb-8">
              {[
                { icon: Calendar, text: `${selectedDay}/${month+1}/${year}` },
                { icon: Clock,    text: selectedSlot! },
                { icon: mode === "presencial" ? MapPin : Video, text: mode === "presencial" ? "Presencial" : "Teleconsulta" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 px-3 py-1.5 bg-accent rounded-full">
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="font-body text-sm font-medium text-accent-foreground">{text}</span>
                </div>
              ))}
            </div>

            <div className="space-y-5">
              {[
                { id: "name",  icon: User,  label: "Nome completo",    type: "text",  placeholder: "Seu nome" },
                { id: "phone", icon: Phone, label: "Telefone / WhatsApp", type: "tel",  placeholder: "(11) 99999-9999" },
                { id: "email", icon: Mail,  label: "E-mail",           type: "email", placeholder: "seu@email.com" },
              ].map(({ id, icon: Icon, label, type, placeholder }) => (
                <div key={id}>
                  <Label htmlFor={id} className="font-body font-medium text-sm mb-1.5 block">{label}</Label>
                  <div className="relative">
                    <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id={id}
                      type={type}
                      placeholder={placeholder}
                      value={form[id as keyof typeof form]}
                      onChange={e => setForm(f => ({ ...f, [id]: e.target.value }))}
                      className="pl-10 font-body"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-between">
              <Button variant="outline" size="lg" onClick={() => setStep(2)} className="font-body">
                <ChevronLeft className="w-4 h-4 mr-1" /> Voltar
              </Button>
              <Button
                size="lg"
                disabled={!form.name || !form.phone || !form.email}
                onClick={() => alert("Agendamento confirmado! (integração com Supabase pendente)")}
                className="gradient-brand border-0 shadow-brand-md font-body font-semibold"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Confirmar Agendamento
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
