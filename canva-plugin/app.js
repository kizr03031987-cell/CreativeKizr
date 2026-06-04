/**
 * CreativeKizr — Plugin para Canva
 * SDK: @canva/app-sdk
 *
 * Para publicar: https://www.canva.com/developers/
 * Ejecutar localmente: npm install && npm start
 */

import { initAppElement } from "@canva/app-ui-kit";
import { addNativeElement } from "@canva/design";

/* ── Catálogo de plantillas CreativeKizr ── */
const PLANTILLAS = [
  {
    id: "colorear-jardin",
    nombre: "Página Colorear — Jardín",
    categoria: "Colorear",
    emoji: "🌸",
    color: "#2EC4B6",
    descripcion: "Marco floral para página para colorear. A4.",
    elementos: [
      { type: "TEXT", top: 40, left: 80, width: 400, text: "Creative Kizr", fontSize: 32, fontWeight: "bold", color: "#1A6B8A" },
      { type: "TEXT", top: 580, left: 80, width: 400, text: "creativekizr.com", fontSize: 14, color: "#A0725A" }
    ]
  },
  {
    id: "post-negocio",
    nombre: "Post Instagram — Negocios",
    categoria: "Redes Sociales",
    emoji: "📱",
    color: "#FF6B6B",
    descripcion: "Plantilla cuadrada 1080×1080 px para negocios.",
    elementos: [
      { type: "TEXT", top: 60, left: 60, width: 420, text: "Tu Mensaje Aquí", fontSize: 48, fontWeight: "bold", color: "#FFFFFF" },
      { type: "TEXT", top: 480, left: 60, width: 420, text: "@creativekizr", fontSize: 18, color: "rgba(255,255,255,0.8)" }
    ]
  },
  {
    id: "planner-semanal",
    nombre: "Planner Semanal",
    categoria: "Planner",
    emoji: "📓",
    color: "#1A6B8A",
    descripcion: "Layout A4 para planner semanal minimalista.",
    elementos: [
      { type: "TEXT", top: 30, left: 40, width: 500, text: "Semana del ___ al ___", fontSize: 22, fontWeight: "bold", color: "#1A6B8A" },
      { type: "TEXT", top: 550, left: 40, width: 200, text: "CreativeKizr", fontSize: 13, color: "#A0725A" }
    ]
  },
  {
    id: "carrusel-portada",
    nombre: "Portada Carrusel",
    categoria: "Carruseles",
    emoji: "🎠",
    color: "#A0725A",
    descripcion: "Primera diapositiva para carrusel educativo.",
    elementos: [
      { type: "TEXT", top: 180, left: 60, width: 420, text: "Título del Carrusel", fontSize: 40, fontWeight: "bold", color: "#FFFFFF" },
      { type: "TEXT", top: 440, left: 60, width: 420, text: "by CreativeKizr", fontSize: 16, color: "rgba(255,255,255,0.7)" }
    ]
  }
];

/* ── UI principal del plugin ── */
export default function App() {
  const [categoriaActiva, setCategoriaActiva] = React.useState("Todas");
  const categorias = ["Todas", ...new Set(PLANTILLAS.map(p => p.categoria))];

  const filtradas = categoriaActiva === "Todas"
    ? PLANTILLAS
    : PLANTILLAS.filter(p => p.categoria === categoriaActiva);

  async function insertarPlantilla(plantilla) {
    for (const el of plantilla.elementos) {
      if (el.type === "TEXT") {
        await addNativeElement({
          type: "TEXT",
          top: el.top,
          left: el.left,
          width: el.width,
          children: [el.text],
          fontSize: el.fontSize,
          fontWeight: el.fontWeight || "normal",
          color: el.color
        });
      }
    }
  }

  const estilos = {
    app: { fontFamily: "sans-serif", padding: "12px", color: "#2D3A42" },
    header: { background: "linear-gradient(135deg,#1A2B35,#0d3d52)", borderRadius: "10px", padding: "14px", marginBottom: "12px", color: "#fff" },
    logo: { fontWeight: "800", fontSize: "1.2rem", margin: 0 },
    tagline: { fontSize: "0.75rem", color: "rgba(255,255,255,0.65)", marginTop: "4px" },
    cats: { display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "12px" },
    catBtn: (activa) => ({
      padding: "4px 12px", border: "none", borderRadius: "50px", cursor: "pointer",
      fontSize: "0.78rem", fontWeight: "600",
      background: activa ? "#2EC4B6" : "#f0f4f7",
      color: activa ? "#fff" : "#5a6a75"
    }),
    grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" },
    card: { border: "1.5px solid #e8eff4", borderRadius: "10px", padding: "10px", cursor: "pointer", transition: "border-color 0.2s" },
    emoji: { fontSize: "1.75rem", marginBottom: "6px" },
    cardTitulo: { fontSize: "0.8rem", fontWeight: "700", color: "#1A2B35", marginBottom: "3px" },
    cardCat: { fontSize: "0.7rem", color: "#6b7c87" },
    btnInsertar: (color) => ({
      marginTop: "8px", width: "100%", padding: "5px 0",
      background: color, color: "#fff", border: "none", borderRadius: "6px",
      fontSize: "0.75rem", fontWeight: "600", cursor: "pointer"
    }),
    footer: { marginTop: "14px", textAlign: "center", fontSize: "0.72rem", color: "#a0adb5" }
  };

  return (
    <div style={estilos.app}>
      <div style={estilos.header}>
        <p style={estilos.logo}>Creative<span style={{color:"#FF6B6B"}}>Kizr</span></p>
        <p style={estilos.tagline}>Plantillas digitales para tu negocio</p>
      </div>

      <div style={estilos.cats}>
        {categorias.map(cat => (
          <button key={cat} style={estilos.catBtn(cat === categoriaActiva)} onClick={() => setCategoriaActiva(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div style={estilos.grid}>
        {filtradas.map(plantilla => (
          <div key={plantilla.id} style={estilos.card}>
            <div style={estilos.emoji}>{plantilla.emoji}</div>
            <p style={estilos.cardTitulo}>{plantilla.nombre}</p>
            <p style={estilos.cardCat}>{plantilla.categoria}</p>
            <button style={estilos.btnInsertar(plantilla.color)} onClick={() => insertarPlantilla(plantilla)}>
              + Insertar
            </button>
          </div>
        ))}
      </div>

      <p style={estilos.footer}>CreativeKizr © 2026 · Hotmart · Amazon KDP · Etsy · eBay</p>
    </div>
  );
}
