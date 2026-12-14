"use client";

import { useEffect, useState } from "react";
import { BookOpen, Bot, CalendarDays, Check, ChevronDown, ChevronRight, CircleHelp, ClipboardList, FileText, GraduationCap, Menu, MessageSquareText, Plus, Search, Send, Settings2, Sparkles, Users, X } from "lucide-react";

const modules = [
  { name: "EducaChat", detail: "Asistente educativo", icon: MessageSquareText, selected: true },
  { name: "TeacherMemory", detail: "Memoria pedagógica", icon: BookOpen },
  { name: "EducaSchool", detail: "Gestión académica", icon: GraduationCap },
  { name: "PequeMentes", detail: "Educación infantil", icon: Sparkles },
];

const starters = [
  { icon: ClipboardList, label: "Planeación de clase", prompt: "Ayúdame a diseñar una planeación de clase" },
  { icon: FileText, label: "Crear una evaluación", prompt: "Ayúdame a crear una evaluación formativa" },
  { icon: BookOpen, label: "Explorar un tema", prompt: "Quiero explorar un tema educativo" },
];

export default function Home() {
  const [language, setLanguage] = useState<"es" | "en">("es");
  const [prompt, setPrompt] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [notice, setNotice] = useState("");
  const english = language === "en";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function submitPrompt(value = prompt) {
    if (!value.trim()) return;
    setNotice(english ? "EducaChat is not connected to an AI provider in this release." : "EducaChat aún no está conectado con un proveedor de IA.");
    setPrompt(value);
  }

  return (
    <main className="shell">
      {mobileNav && <button aria-label="Cerrar menú" className="mobile-scrim" onClick={() => setMobileNav(false)} />}
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand-row"><div className="brand-mark"><Sparkles size={19} strokeWidth={2.2} /></div><div className="brand-name">educaia<span>.</span><small>INTELLIGENCE FOR EDUCATION</small></div><button className="icon-button mobile-close" aria-label="Cerrar menú" onClick={() => setMobileNav(false)}><X size={18} /></button></div>
        <button className="workspace-switch"><div className="school-mark">A</div><span><b>Mi espacio</b><small>{english ? "Personal workspace" : "Espacio personal"}</small></span><ChevronDown size={15} /></button>
        <button className="new-chat" onClick={() => { setPrompt(""); setNotice(english ? "New conversation" : "Nueva conversación"); }}><Plus size={17} />{english ? "New conversation" : "Nueva conversación"}<span>⌘ K</span></button>
        <div className="nav-label">{english ? "WORKSPACE" : "ESPACIO DE TRABAJO"}</div>
        <nav className="module-list" aria-label={english ? "Main navigation" : "Navegación principal"}>
          {modules.map(({ name, detail, icon: Icon, selected }) => <button key={name} className={`module-link ${selected ? "active" : ""}`} onClick={() => selected ? setNotice("") : setNotice(english ? `${name} is coming in a future release.` : `${name} estará disponible en una próxima etapa.`)}><Icon size={17} /><span><b>{name}</b><small>{english ? ({ "Asistente educativo": "Education assistant", "Memoria pedagógica": "Teaching memory", "Gestión académica": "Academic management", "Educación infantil": "Early learning" } as Record<string,string>)[detail] : detail}</small></span>{selected && <span className="active-dot" />}</button>)}
        </nav>
        <div className="nav-label recent-label">{english ? "RECENT CONVERSATIONS" : "CONVERSACIONES RECIENTES"}<button className="mini-icon" aria-label="Buscar conversaciones" onClick={() => setNotice(english ? "No saved conversations yet." : "Aún no hay conversaciones guardadas.")}><Search size={14} /></button></div>
        <div className="empty-history"><MessageSquareText size={17} /><span>{english ? "Your conversations will appear here" : "Tus conversaciones aparecerán aquí"}</span></div>
        <div className="sidebar-bottom"><button className="bottom-link" onClick={() => setNotice(english ? "Help center coming soon." : "El centro de ayuda estará disponible pronto.")}><CircleHelp size={17} />{english ? "Help center" : "Centro de ayuda"}</button><button className="bottom-link" onClick={() => setNotice(english ? "Settings coming soon." : "La configuración estará disponible pronto.")}><Settings2 size={17} />{english ? "Settings" : "Configuración"}</button><div className="profile"><div className="avatar">D</div><span><b>{english ? "Teacher" : "Docente"}</b><small>{english ? "Personal account" : "Cuenta personal"}</small></span><button className="mini-icon" aria-label="Opciones de perfil" onClick={() => setNotice(english ? "Profile options will be available with accounts." : "Las opciones de perfil estarán disponibles cuando se habiliten las cuentas.")}><ChevronDown size={15} /></button></div></div>
      </aside>

      <section className="main-panel">
        <header className="topbar"><button className="icon-button menu-button" aria-label="Abrir menú" onClick={() => setMobileNav(true)}><Menu size={19} /></button><div className="breadcrumb"><span>{english ? "Workspace" : "Espacio de trabajo"}</span><ChevronRight size={14} /><b>EducaChat</b></div><div className="top-actions"><span className="status-pill"><i />{english ? "Workspace ready" : "Espacio listo"}</span><button className="language-toggle" onClick={() => setLanguage(english ? "es" : "en")} aria-label={english ? "Cambiar a español" : "Switch to English"}>{english ? "EN" : "ES"}<ChevronDown size={13} /></button><div className="avatar top-avatar">D</div></div></header>

        <div className="content-wrap">
          <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line" />{english ? "YOUR TEACHING COPILOT" : "TU COPILOTO PARA ENSEÑAR"}</div><h1>{english ? "Good morning" : "Buenos días"}<span>, {english ? "teacher" : "docente"} <span className="wave">✳</span></span></h1><p className="subtitle">{english ? "What would you like to create or explore today?" : "¿Qué te gustaría crear o explorar hoy?"}</p></div><div className="date-pill"><CalendarDays size={15} /><span suppressHydrationWarning>{new Intl.DateTimeFormat(language, { weekday: "long", day: "numeric", month: "long" }).format(new Date())}</span></div></div>

          <section className="chat-card">
            <div className="chat-topline"><div className="assistant-id"><div className="assistant-icon"><Bot size={18} /></div><span><b>EducaChat</b><small>{english ? "Education assistant" : "Asistente especializado en educación"}</small></span></div><button className="model-pill" onClick={() => setNotice(english ? "Model selection will arrive with the EducaChat provider integration." : "La selección de modelo llegará con la integración de proveedores de EducaChat.")}><span className="model-dot" />{english ? "AI provider" : "Proveedor IA"}<ChevronDown size={14} /></button></div>
            <div className="chat-empty"><div className="chat-emblem"><div className="emblem-inner"><Sparkles size={23} /></div><span className="orbit orbit-one"/><span className="orbit orbit-two"/></div><h2>{english ? "A thoughtful partner for teaching" : "Un aliado para enseñar mejor"}</h2><p>{english ? "Plan lessons, create learning materials, and explore ideas with an assistant designed for education." : "Planea clases, crea materiales de aprendizaje y explora ideas con un asistente pensado para la educación."}</p>
              <div className="suggestion-grid">{starters.map(({ icon: Icon, label, prompt: starterPrompt }) => <button key={label} className="suggestion" onClick={() => submitPrompt(starterPrompt)}><Icon size={17} /><span>{english ? ({"Planeación de clase":"Lesson plan", "Crear una evaluación":"Create an assessment", "Explorar un tema":"Explore a topic"} as Record<string,string>)[label] : label}</span><ChevronRight size={15} /></button>)}</div>
            </div>
            <form className="composer" onSubmit={(e) => { e.preventDefault(); submitPrompt(); }}><textarea aria-label={english ? "Message EducaChat" : "Escribe a EducaChat"} placeholder={english ? "Ask anything about teaching and learning..." : "Pregunta sobre enseñanza y aprendizaje..."} value={prompt} onChange={e => setPrompt(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submitPrompt(); } }} /><div className="composer-footer"><span><span className="sparkle-small"><Sparkles size={12} /></span>{english ? "AI responses will be identified when enabled" : "Las respuestas de IA se identificarán al habilitarse"}</span><button className="send-button" aria-label={english ? "Send message" : "Enviar mensaje"} type="submit"><Send size={16} /></button></div></form>
            {notice && <div role="status" className="notice"><span>{notice}</span><button aria-label="Cerrar aviso" onClick={() => setNotice("")}><X size={14} /></button></div>}
            <p className="privacy-note"><Check size={13} />{english ? "Conversations are not saved in this early release." : "En esta versión inicial, las conversaciones no se guardan."}</p>
          </section>

          <div className="below-grid"><section className="info-card"><div className="card-heading"><div><span className="card-icon green"><Users size={17} /></span><div><h3>{english ? "Your teaching space" : "Tu espacio docente"}</h3><p>{english ? "A place for your educational work" : "Un lugar para tu trabajo educativo"}</p></div></div><button className="text-action" onClick={() => setNotice(english ? "Institution setup is coming in a future release." : "La configuración institucional llegará en una próxima etapa.")}>{english ? "Set up" : "Configurar"}<ChevronRight size={14} /></button></div><div className="card-empty"><span className="empty-dot" />{english ? "Add your institution to personalize your workspace." : "Añade tu institución para personalizar tu espacio."}</div></section>
            <section className="info-card memory-card"><div className="card-heading"><div><span className="card-icon violet"><BookOpen size={17} /></span><div><h3>TeacherMemory</h3><p>{english ? "Your pedagogical context" : "Tu contexto pedagógico"}</p></div></div><button className="tiny-arrow" aria-label="Ver TeacherMemory" onClick={() => setNotice(english ? "TeacherMemory is coming in a future release." : "TeacherMemory estará disponible en una próxima etapa.")}><ChevronRight size={16} /></button></div><div className="memory-body"><div className="memory-lines"><i/><i/><i/></div><span>{english ? "No teaching notes saved yet" : "Todavía no hay notas pedagógicas"}</span></div></section></div>
          <footer className="footer"><span>EDUCAIA <i>·</i> {english ? "Open-source education tools" : "Herramientas educativas abiertas"}</span><span><span className="version">v0.1 · {english ? "Early access" : "Acceso inicial"}</span></span></footer>
        </div>
      </section>
    </main>
  );
}
