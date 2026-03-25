import { useState } from "react";
import {
  Calendar, FileText, FlaskConical, ClipboardList,
  LogOut, Bell, User, ChevronRight, Download, Eye,
  Clock, CheckCircle2, XCircle, Menu, X, Stethoscope
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const tabs = [
  { id: "dashboard",   icon: User,         label: "Visão Geral" },
  { id: "consultas",   icon: Calendar,     label: "Consultas" },
  { id: "documentos",  icon: FileText,     label: "Documentos" },
  { id: "exames",      icon: FlaskConical, label: "Exames" },
  { id: "receitas",    icon: ClipboardList,label: "Receitas" },
];

const appointments = [
  { id: 1, date: "15/07/2024", time: "09:00", type: "Presencial", status: "confirmed", specialty: "Cardiologia" },
  { id: 2, date: "28/06/2024", time: "14:30", type: "Teleconsulta", status: "completed", specialty: "Cardiologia" },
  { id: 3, date: "10/06/2024", time: "10:00", type: "Presencial", status: "completed", specialty: "Cardiologia" },
  { id: 4, date: "05/05/2024", time: "11:30", type: "Presencial", status: "cancelled", specialty: "Cardiologia" },
];

const documents = [
  { id: 1, name: "Receita Médica — Jun/2024",    date: "28/06/2024", type: "Receita",  icon: ClipboardList },
  { id: 2, name: "Laudo ECG — Jun/2024",          date: "28/06/2024", type: "Laudo",    icon: FlaskConical },
  { id: 3, name: "Relatório Holter 24h",           date: "10/06/2024", type: "Relatório",icon: FileText },
  { id: 4, name: "Receita Médica — Mai/2024",    date: "05/05/2024", type: "Receita",  icon: ClipboardList },
  { id: 5, name: "Exame de Sangue Completo",      date: "20/04/2024", type: "Exame",   icon: FlaskConical },
];

const statusMap: Record<string, { label: string; color: string; icon: typeof CheckCircle2 }> = {
  confirmed: { label: "Confirmada",  color: "bg-success/10 text-success border-success/20", icon: CheckCircle2 },
  completed: { label: "Realizada",   color: "bg-muted text-muted-foreground border-border",  icon: CheckCircle2 },
  cancelled: { label: "Cancelada",   color: "bg-destructive/10 text-destructive border-destructive/20", icon: XCircle },
};

export default function ClientePage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-muted/30 flex">

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-sidebar flex flex-col shadow-brand-xl transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:flex`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 px-6 py-5 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center shadow-brand-sm">
            <Stethoscope className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-sidebar-primary-foreground">
            Med<span className="text-brand-300">Pro</span>
          </span>
          <button
            className="ml-auto lg:hidden text-sidebar-foreground hover:text-sidebar-primary-foreground"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Patient info */}
        <div className="px-6 py-5 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gradient-brand flex items-center justify-center flex-shrink-0">
              <span className="font-display font-bold text-primary-foreground text-sm">MS</span>
            </div>
            <div className="min-w-0">
              <p className="font-body font-semibold text-sidebar-primary-foreground text-sm truncate">Maria Silva</p>
              <p className="font-body text-xs text-sidebar-foreground">Paciente</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {tabs.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium transition-all ${
                activeTab === id
                  ? "bg-sidebar-accent text-sidebar-primary-foreground shadow-sm"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-primary-foreground"
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
              {activeTab === id && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
            </button>
          ))}
        </nav>

        {/* Footer actions */}
        <div className="px-3 py-4 border-t border-sidebar-border space-y-1">
          <Link to="/agendar">
            <Button size="sm" className="w-full gradient-brand border-0 font-body font-semibold text-xs">
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Nova Consulta
            </Button>
          </Link>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-destructive transition-all">
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-card border-b border-border flex items-center px-4 sm:px-6 gap-4 sticky top-0 z-20">
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="font-display font-bold text-foreground truncate">
              {tabs.find(t => t.id === activeTab)?.label}
            </h1>
          </div>
          <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6 overflow-auto">

          {activeTab === "dashboard" && (
            <div className="animate-fade-up space-y-6">
              {/* Welcome */}
              <div className="bg-gradient-to-r from-brand-700 to-brand-500 rounded-2xl p-6 text-primary-foreground shadow-brand-lg">
                <p className="font-body text-brand-200 text-sm mb-1">Bom dia,</p>
                <h2 className="font-display text-2xl font-bold mb-1">Maria Silva</h2>
                <p className="font-body text-brand-100 text-sm">Sua próxima consulta é no dia 15/07 às 09h00</p>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Consultas",    value: "8",  icon: Calendar,   color: "text-primary" },
                  { label: "Documentos",   value: "12", icon: FileText,   color: "text-success" },
                  { label: "Receitas",     value: "3",  icon: ClipboardList, color: "text-warning" },
                  { label: "Pendentes",    value: "1",  icon: Clock,      color: "text-destructive" },
                ].map(({ label, value, icon: Icon, color }) => (
                  <div key={label} className="bg-card border border-border rounded-2xl p-5 shadow-brand-sm">
                    <Icon className={`w-5 h-5 ${color} mb-3`} />
                    <p className="font-display font-bold text-2xl text-foreground">{value}</p>
                    <p className="font-body text-xs text-muted-foreground mt-1">{label}</p>
                  </div>
                ))}
              </div>

              {/* Next appointment */}
              <div className="bg-card border border-border rounded-2xl p-6 shadow-brand-sm">
                <h3 className="font-display font-bold text-lg text-foreground mb-4">Próxima Consulta</h3>
                <div className="flex items-center gap-4 p-4 bg-accent rounded-xl border border-accent-foreground/10">
                  <div className="w-12 h-12 rounded-xl gradient-brand flex items-center justify-center flex-shrink-0 shadow-brand-sm">
                    <Calendar className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body font-semibold text-foreground">Cardiologia — Dr. João Silva</p>
                    <p className="font-body text-sm text-muted-foreground">15 de Julho de 2024 · 09:00 · Presencial</p>
                  </div>
                  <Badge className="bg-success/10 text-success border-success/20 border font-body text-xs">
                    Confirmada
                  </Badge>
                </div>
              </div>

              {/* Recent docs */}
              <div className="bg-card border border-border rounded-2xl p-6 shadow-brand-sm">
                <h3 className="font-display font-bold text-lg text-foreground mb-4">Documentos Recentes</h3>
                <div className="space-y-3">
                  {documents.slice(0, 3).map(({ id, name, date, type, icon: Icon }) => (
                    <div key={id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group">
                      <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-body font-medium text-sm text-foreground truncate">{name}</p>
                        <p className="font-body text-xs text-muted-foreground">{date} · {type}</p>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Download className="w-4 h-4 text-muted-foreground hover:text-primary" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "consultas" && (
            <div className="animate-fade-up space-y-4">
              {appointments.map(({ id, date, time, type, status, specialty }) => {
                const s = statusMap[status];
                const Icon = s.icon;
                return (
                  <div key={id} className="bg-card border border-border rounded-2xl p-5 shadow-brand-sm flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-brand flex items-center justify-center flex-shrink-0 shadow-brand-sm">
                      <Calendar className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-body font-semibold text-foreground">{specialty} — Dr. João Silva</p>
                      <p className="font-body text-sm text-muted-foreground">{date} · {time} · {type}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-body font-semibold ${s.color}`}>
                        <Icon className="w-3.5 h-3.5" />
                        {s.label}
                      </span>
                      {status === "completed" && (
                        <Button variant="outline" size="sm" className="font-body text-xs gap-1.5">
                          <Eye className="w-3.5 h-3.5" /> Ver laudo
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {(activeTab === "documentos" || activeTab === "exames" || activeTab === "receitas") && (
            <div className="animate-fade-up space-y-3">
              {documents
                .filter(d =>
                  activeTab === "documentos" ? true :
                  activeTab === "exames"     ? ["Exame", "Laudo"].includes(d.type) :
                  d.type === "Receita"
                )
                .map(({ id, name, date, type, icon: Icon }) => (
                <div key={id} className="bg-card border border-border rounded-2xl p-5 shadow-brand-sm flex items-center gap-4 group hover:shadow-brand-md transition-shadow">
                  <div className="w-11 h-11 rounded-xl gradient-brand flex items-center justify-center flex-shrink-0 shadow-brand-sm">
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body font-semibold text-foreground truncate">{name}</p>
                    <p className="font-body text-xs text-muted-foreground">{date} · {type}</p>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm" className="font-body text-xs gap-1.5">
                      <Eye className="w-3.5 h-3.5" /> Ver
                    </Button>
                    <Button variant="ghost" size="sm" className="font-body text-xs gap-1.5">
                      <Download className="w-3.5 h-3.5" /> Baixar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
