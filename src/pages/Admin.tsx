import { useState } from "react";
import {
  LayoutDashboard, Calendar, DollarSign, Settings, Users, Bell,
  TrendingUp, TrendingDown, Clock, CheckCircle2, XCircle, Plus,
  ChevronRight, MoreVertical, Menu, X, Stethoscope, Search,
  FileText, LogOut, ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Area, AreaChart
} from "recharts";

const sidebarItems = [
  { id: "dashboard",   icon: LayoutDashboard, label: "Dashboard" },
  { id: "agenda",      icon: Calendar,        label: "Agenda" },
  { id: "pacientes",   icon: Users,           label: "Pacientes" },
  { id: "faturamento", icon: DollarSign,      label: "Faturamento" },
  { id: "configuracoes",icon: Settings,       label: "Configurações" },
];

const revenueData = [
  { mes: "Jan", valor: 18500 },
  { mes: "Fev", valor: 21000 },
  { mes: "Mar", valor: 19800 },
  { mes: "Abr", valor: 24500 },
  { mes: "Mai", valor: 22100 },
  { mes: "Jun", valor: 26800 },
  { mes: "Jul", valor: 29200 },
];

const appointmentsByDay = [
  { dia: "Seg", total: 8 },
  { dia: "Ter", total: 10 },
  { dia: "Qua", total: 7 },
  { dia: "Qui", total: 12 },
  { dia: "Sex", total: 9 },
  { dia: "Sáb", total: 5 },
];

const todayAppointments = [
  { id: 1, patient: "Maria Silva",     time: "08:00", type: "Presencial",   status: "confirmed" },
  { id: 2, patient: "Carlos Ramos",    time: "08:30", type: "Teleconsulta", status: "confirmed" },
  { id: 3, patient: "Ana Oliveira",    time: "09:00", type: "Presencial",   status: "in_progress" },
  { id: 4, patient: "José Santos",     time: "09:30", type: "Presencial",   status: "waiting" },
  { id: 5, patient: "Paula Ferreira",  time: "10:00", type: "Teleconsulta", status: "waiting" },
  { id: 6, patient: "Ricardo Lima",    time: "10:30", type: "Presencial",   status: "cancelled" },
  { id: 7, patient: "Fernanda Costa",  time: "11:00", type: "Presencial",   status: "waiting" },
  { id: 8, patient: "Bruno Martins",   time: "11:30", type: "Presencial",   status: "waiting" },
];

const statusStyle: Record<string, { label: string; cls: string }> = {
  confirmed:    { label: "Confirmado",    cls: "bg-success/10 text-success border-success/20" },
  in_progress:  { label: "Em atend.",     cls: "bg-primary/10 text-primary border-primary/20" },
  waiting:      { label: "Aguardando",   cls: "bg-warning/10 text-warning border-warning/20" },
  cancelled:    { label: "Cancelado",    cls: "bg-destructive/10 text-destructive border-destructive/20" },
};

const topPatients = [
  { name: "Maria Silva",    visits: 12, amount: "R$ 3.600" },
  { name: "Carlos Ramos",   visits: 9,  amount: "R$ 2.700" },
  { name: "Ana Oliveira",   visits: 8,  amount: "R$ 2.400" },
  { name: "José Santos",    visits: 7,  amount: "R$ 2.100" },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-muted/30 flex">

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-sidebar flex flex-col shadow-brand-xl transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:flex`}
      >
        <div className="flex items-center gap-2 px-6 py-5 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center">
            <Stethoscope className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-sidebar-primary-foreground">
            Med<span className="text-brand-300">Pro</span>
          </span>
          <span className="ml-auto text-xs font-body bg-brand-400/20 text-brand-300 px-2 py-0.5 rounded-full">Admin</span>
          <button className="lg:hidden text-sidebar-foreground" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Admin info */}
        <div className="px-6 py-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full gradient-brand flex items-center justify-center flex-shrink-0">
              <span className="font-display font-bold text-primary-foreground text-xs">JS</span>
            </div>
            <div>
              <p className="font-body font-semibold text-sidebar-primary-foreground text-sm">Dr. João Silva</p>
              <p className="font-body text-xs text-sidebar-foreground">Administrador</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {sidebarItems.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium transition-all ${
                activeTab === id
                  ? "bg-sidebar-accent text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-primary-foreground"
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
              {activeTab === id && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
            </button>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-sidebar-border">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-destructive transition-all">
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <header className="h-16 bg-card border-b border-border flex items-center px-4 sm:px-6 gap-4 sticky top-0 z-20">
          <button className="lg:hidden p-2 rounded-lg hover:bg-muted" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1 hidden sm:block">
            <div className="relative max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="pl-9 h-9 font-body text-sm bg-muted border-0" placeholder="Buscar paciente..." />
            </div>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
            </button>
            <Button size="sm" className="gradient-brand border-0 font-body font-semibold gap-1.5 hidden sm:flex">
              <Plus className="w-4 h-4" /> Novo agendamento
            </Button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 overflow-auto">

          {/* ── DASHBOARD ── */}
          {activeTab === "dashboard" && (
            <div className="space-y-6 animate-fade-up">

              {/* KPIs */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Consultas hoje",    value: "8",           sub: "+2 vs ontem",   icon: Calendar,   trend: "up",   color: "text-primary" },
                  { label: "Faturamento (mês)", value: "R$ 29.200",   sub: "+9% vs jun",    icon: DollarSign, trend: "up",   color: "text-success" },
                  { label: "Novos pacientes",   value: "14",          sub: "Este mês",      icon: Users,      trend: "up",   color: "text-warning" },
                  { label: "Cancelamentos",     value: "3",           sub: "-1 vs sem. ant",icon: XCircle,    trend: "down", color: "text-destructive" },
                ].map(({ label, value, sub, icon: Icon, trend, color }) => (
                  <div key={label} className="bg-card border border-border rounded-2xl p-5 shadow-brand-sm hover:shadow-brand-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <Icon className={`w-5 h-5 ${color}`} />
                      <div className={`flex items-center gap-1 text-xs font-body font-semibold ${trend === "up" ? "text-success" : "text-destructive"}`}>
                        {trend === "up" ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                    <p className="font-display font-bold text-2xl text-foreground mb-0.5">{value}</p>
                    <p className="font-body text-xs text-muted-foreground">{label}</p>
                    <p className={`font-body text-xs mt-1 font-medium ${trend === "up" ? "text-success" : "text-destructive"}`}>{sub}</p>
                  </div>
                ))}
              </div>

              {/* Charts row */}
              <div className="grid lg:grid-cols-3 gap-6">

                {/* Revenue chart */}
                <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-brand-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-display font-bold text-lg text-foreground">Faturamento Mensal</h3>
                      <p className="font-body text-xs text-muted-foreground mt-0.5">Jan — Jul 2024</p>
                    </div>
                    <button className="flex items-center gap-1.5 text-xs font-body text-primary hover:text-primary/80 transition-colors">
                      Ver tudo <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor="hsl(217,91%,50%)" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="hsl(217,91%,50%)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,30%,90%)" />
                      <XAxis dataKey="mes" tick={{ fontSize: 12, fontFamily: "Inter", fill: "hsl(220,15%,46%)" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fontFamily: "Inter", fill: "hsl(220,15%,46%)" }} axisLine={false} tickLine={false} tickFormatter={v => `R$${(v/1000).toFixed(0)}k`} />
                      <Tooltip
                        contentStyle={{ borderRadius: 12, border: "1px solid hsl(214,30%,90%)", fontFamily: "Inter", fontSize: 12 }}
                        formatter={(v: number) => [`R$ ${v.toLocaleString("pt-BR")}`, "Faturamento"]}
                      />
                      <Area type="monotone" dataKey="valor" stroke="hsl(217,91%,50%)" strokeWidth={2.5} fill="url(#colorRevenue)" dot={{ r: 4, fill: "hsl(217,91%,50%)", strokeWidth: 0 }} activeDot={{ r: 6 }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Appointments by day */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-brand-sm">
                  <h3 className="font-display font-bold text-lg text-foreground mb-1">Consultas / Dia</h3>
                  <p className="font-body text-xs text-muted-foreground mb-5">Semana atual</p>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={appointmentsByDay} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,30%,90%)" />
                      <XAxis dataKey="dia" tick={{ fontSize: 11, fontFamily: "Inter", fill: "hsl(220,15%,46%)" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fontFamily: "Inter", fill: "hsl(220,15%,46%)" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(214,30%,90%)", fontFamily: "Inter", fontSize: 12 }} />
                      <Bar dataKey="total" fill="hsl(217,91%,50%)" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Today + Top patients */}
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Today's appointments */}
                <div className="lg:col-span-2 bg-card border border-border rounded-2xl shadow-brand-sm overflow-hidden">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                    <h3 className="font-display font-bold text-lg text-foreground">Agenda de Hoje</h3>
                    <Badge variant="outline" className="font-body text-xs">{todayAppointments.length} consultas</Badge>
                  </div>
                  <div className="divide-y divide-border">
                    {todayAppointments.map(({ id, patient, time, type, status }) => {
                      const s = statusStyle[status];
                      return (
                        <div key={id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-muted/30 transition-colors">
                          <div className="w-8 h-8 rounded-full gradient-brand flex items-center justify-center flex-shrink-0">
                            <span className="font-body font-bold text-primary-foreground text-xs">
                              {patient.split(" ").map(w => w[0]).slice(0,2).join("")}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-body font-semibold text-sm text-foreground truncate">{patient}</p>
                            <p className="font-body text-xs text-muted-foreground">{time} · {type}</p>
                          </div>
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-body font-semibold ${s.cls}`}>
                            {s.label}
                          </span>
                          <button className="text-muted-foreground hover:text-foreground transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Top patients */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-brand-sm">
                  <h3 className="font-display font-bold text-lg text-foreground mb-4">Top Pacientes</h3>
                  <div className="space-y-4">
                    {topPatients.map(({ name, visits, amount }, i) => (
                      <div key={name} className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                          <span className="font-body font-bold text-xs text-primary">{i + 1}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-body font-semibold text-sm text-foreground truncate">{name}</p>
                          <p className="font-body text-xs text-muted-foreground">{visits} consultas</p>
                        </div>
                        <span className="font-body text-xs font-semibold text-success">{amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── AGENDA ── */}
          {activeTab === "agenda" && (
            <div className="animate-fade-up space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-foreground">Agenda</h2>
                <Button size="sm" className="gradient-brand border-0 font-body font-semibold gap-1.5">
                  <Plus className="w-4 h-4" /> Novo agendamento
                </Button>
              </div>
              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-brand-sm">
                <div className="px-6 py-4 border-b border-border">
                  <p className="font-body font-semibold text-foreground">Segunda-feira, 15 de Julho de 2024</p>
                </div>
                <div className="divide-y divide-border">
                  {todayAppointments.map(({ id, patient, time, type, status }) => {
                    const s = statusStyle[status];
                    return (
                      <div key={id} className="flex items-center gap-4 px-6 py-4 hover:bg-muted/30 transition-colors group">
                        <div className="text-right w-16">
                          <p className="font-body font-bold text-sm text-foreground">{time}</p>
                        </div>
                        <div className="w-px h-10 bg-border" />
                        <div className="w-9 h-9 rounded-full gradient-brand flex items-center justify-center flex-shrink-0">
                          <span className="font-body font-bold text-primary-foreground text-xs">
                            {patient.split(" ").map(w => w[0]).slice(0,2).join("")}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-body font-semibold text-foreground">{patient}</p>
                          <p className="font-body text-xs text-muted-foreground">{type} · Cardiologia</p>
                        </div>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-body font-semibold ${s.cls}`}>
                          {s.label}
                        </span>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="outline" size="sm" className="text-xs font-body">Editar</Button>
                          <Button variant="outline" size="sm" className="text-xs font-body text-destructive hover:text-destructive">Cancelar</Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ── PACIENTES ── */}
          {activeTab === "pacientes" && (
            <div className="animate-fade-up space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-foreground">Pacientes</h2>
                <Button size="sm" className="gradient-brand border-0 font-body font-semibold gap-1.5">
                  <Plus className="w-4 h-4" /> Novo paciente
                </Button>
              </div>
              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-brand-sm">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      {["Paciente", "Telefone", "Última consulta", "Consultas", "Status"].map(h => (
                        <th key={h} className="text-left px-6 py-3.5 text-xs font-body font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      { name: "Maria Silva",    phone: "(11) 99999-1111", last: "28/06/2024", total: 12, active: true },
                      { name: "Carlos Ramos",   phone: "(11) 99999-2222", last: "20/06/2024", total: 9,  active: true },
                      { name: "Ana Oliveira",   phone: "(11) 99999-3333", last: "15/06/2024", total: 8,  active: true },
                      { name: "José Santos",    phone: "(11) 99999-4444", last: "01/06/2024", total: 7,  active: false },
                      { name: "Paula Ferreira", phone: "(11) 99999-5555", last: "28/05/2024", total: 5,  active: true },
                    ].map(({ name, phone, last, total, active }) => (
                      <tr key={name} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full gradient-brand flex items-center justify-center flex-shrink-0">
                              <span className="font-body font-bold text-primary-foreground text-xs">
                                {name.split(" ").map(w => w[0]).slice(0,2).join("")}
                              </span>
                            </div>
                            <span className="font-body font-semibold text-sm text-foreground">{name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-body text-sm text-muted-foreground">{phone}</td>
                        <td className="px-6 py-4 font-body text-sm text-muted-foreground">{last}</td>
                        <td className="px-6 py-4 font-body text-sm text-foreground font-semibold">{total}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-body font-semibold ${active ? "bg-success/10 text-success border-success/20" : "bg-muted text-muted-foreground border-border"}`}>
                            {active ? "Ativo" : "Inativo"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── FATURAMENTO ── */}
          {activeTab === "faturamento" && (
            <div className="animate-fade-up space-y-6">
              <h2 className="font-display text-2xl font-bold text-foreground">Faturamento</h2>

              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: "Faturamento Julho",  value: "R$ 29.200", trend: "+9%", icon: DollarSign, color: "text-success" },
                  { label: "Consultas realizadas", value: "98",       trend: "+5%", icon: CheckCircle2, color: "text-primary" },
                  { label: "Ticket médio",       value: "R$ 298",    trend: "+4%", icon: TrendingUp, color: "text-warning" },
                ].map(({ label, value, trend, icon: Icon, color }) => (
                  <div key={label} className="bg-card border border-border rounded-2xl p-6 shadow-brand-sm">
                    <Icon className={`w-5 h-5 ${color} mb-3`} />
                    <p className="font-display font-bold text-3xl text-foreground mb-1">{value}</p>
                    <p className="font-body text-sm text-muted-foreground">{label}</p>
                    <p className="font-body text-xs text-success font-semibold mt-2">{trend} vs mês anterior</p>
                  </div>
                ))}
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 shadow-brand-sm">
                <h3 className="font-display font-bold text-lg text-foreground mb-6">Evolução do Faturamento</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRev2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="hsl(217,91%,50%)" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="hsl(217,91%,50%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,30%,90%)" />
                    <XAxis dataKey="mes" tick={{ fontSize: 12, fontFamily: "Inter", fill: "hsl(220,15%,46%)" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fontFamily: "Inter", fill: "hsl(220,15%,46%)" }} axisLine={false} tickLine={false} tickFormatter={v => `R$${(v/1000).toFixed(0)}k`} />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: "1px solid hsl(214,30%,90%)", fontFamily: "Inter", fontSize: 12 }}
                      formatter={(v: number) => [`R$ ${v.toLocaleString("pt-BR")}`, "Faturamento"]}
                    />
                    <Area type="monotone" dataKey="valor" stroke="hsl(217,91%,50%)" strokeWidth={2.5} fill="url(#colorRev2)" dot={{ r: 4, fill: "hsl(217,91%,50%)", strokeWidth: 0 }} activeDot={{ r: 6 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-brand-sm">
                <div className="px-6 py-4 border-b border-border">
                  <h3 className="font-display font-bold text-lg text-foreground">Transações Recentes</h3>
                </div>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      {["Paciente", "Data", "Serviço", "Valor", "Status"].map(h => (
                        <th key={h} className="text-left px-6 py-3 text-xs font-body font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      { patient: "Maria Silva",    date: "28/06", service: "Consulta",    value: "R$ 350",  status: "Pago" },
                      { patient: "Carlos Ramos",   date: "28/06", service: "Teleconsulta",value: "R$ 280",  status: "Pago" },
                      { patient: "Ana Oliveira",   date: "27/06", service: "ECG",          value: "R$ 180",  status: "Pago" },
                      { patient: "José Santos",    date: "26/06", service: "Consulta",    value: "R$ 350",  status: "Pendente" },
                      { patient: "Paula Ferreira", date: "25/06", service: "Holter 24h",  value: "R$ 520",  status: "Pago" },
                    ].map(({ patient, date, service, value, status }) => (
                      <tr key={patient+date} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4 font-body font-semibold text-sm text-foreground">{patient}</td>
                        <td className="px-6 py-4 font-body text-sm text-muted-foreground">{date}/2024</td>
                        <td className="px-6 py-4 font-body text-sm text-foreground">{service}</td>
                        <td className="px-6 py-4 font-body font-bold text-sm text-foreground">{value}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-body font-semibold ${status === "Pago" ? "bg-success/10 text-success border-success/20" : "bg-warning/10 text-warning border-warning/20"}`}>
                            {status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── CONFIGURAÇÕES ── */}
          {activeTab === "configuracoes" && (
            <div className="animate-fade-up space-y-6">
              <h2 className="font-display text-2xl font-bold text-foreground">Configurações</h2>

              {[
                {
                  title: "Perfil Profissional",
                  desc: "Informações exibidas na página pública do profissional",
                  fields: [
                    { label: "Nome completo",        placeholder: "Dr. João Silva", type: "text" },
                    { label: "CRM / Registro",       placeholder: "CRM-SP 123.456", type: "text" },
                    { label: "Especialidade",        placeholder: "Cardiologista", type: "text" },
                    { label: "E-mail de contato",    placeholder: "contato@drjoaosilva.com.br", type: "email" },
                    { label: "Telefone / WhatsApp",  placeholder: "(11) 99999-9999", type: "tel" },
                    { label: "Endereço do consultório", placeholder: "Av. Paulista, 1000 — Sala 304", type: "text" },
                  ],
                },
                {
                  title: "Horários de Atendimento",
                  desc: "Configure os dias e horários disponíveis para agendamento",
                  fields: [
                    { label: "Abertura (manhã)",  placeholder: "08:00", type: "time" },
                    { label: "Fechamento (manhã)", placeholder: "12:00", type: "time" },
                    { label: "Abertura (tarde)",  placeholder: "14:00", type: "time" },
                    { label: "Fechamento (tarde)", placeholder: "18:00", type: "time" },
                    { label: "Duração da consulta (min)", placeholder: "30", type: "number" },
                  ],
                },
              ].map(({ title, desc, fields }) => (
                <div key={title} className="bg-card border border-border rounded-2xl p-6 shadow-brand-sm">
                  <h3 className="font-display font-bold text-lg text-foreground mb-1">{title}</h3>
                  <p className="font-body text-sm text-muted-foreground mb-6">{desc}</p>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {fields.map(({ label, placeholder, type }) => (
                      <div key={label}>
                        <label className="font-body font-medium text-sm text-foreground mb-1.5 block">{label}</label>
                        <Input type={type} placeholder={placeholder} className="font-body" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex justify-end">
                    <Button className="gradient-brand border-0 font-body font-semibold">Salvar alterações</Button>
                  </div>
                </div>
              ))}

              {/* White-label config */}
              <div className="bg-gradient-to-r from-brand-900 to-brand-700 rounded-2xl p-6 shadow-brand-lg">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-lg text-primary-foreground mb-1">White Label — MedPro</h3>
                    <p className="font-body text-brand-200 text-sm leading-relaxed mb-4">
                      Esta plataforma é replicável para qualquer profissional: médico, dentista, advogado,
                      fisioterapeuta, psicólogo e mais. Configure domínio, cores e textos para cada cliente.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["Médicos","Dentistas","Advogados","Fisioterapeutas","Psicólogos","Nutricionistas","Veterinários"].map(s => (
                        <span key={s} className="px-3 py-1 bg-white/10 rounded-full text-xs font-body font-semibold text-primary-foreground">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
