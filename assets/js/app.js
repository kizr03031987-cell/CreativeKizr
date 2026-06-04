/* CreativeKizr — app.js */

const CATALOGO = [
  {
    id: 1,
    titulo: "Pack Páginas para Colorear — Jardín Mágico",
    categoria: "Colorear",
    descripcion: "50 páginas únicas con flores, mariposas y jardines. Formato A4, listo para imprimir o vender.",
    precio: "$4.99",
    emoji: "🌸",
    fondo: "rgba(46,196,182,0.1)",
    tienda: "etsy",
    enlace: "#"
  },
  {
    id: 2,
    titulo: "Planner Semanal 2026 — Minimalista",
    categoria: "Planner",
    descripcion: "52 semanas diseñadas para maximizar tu productividad. Incluye tracker de hábitos y metas.",
    precio: "$3.99",
    emoji: "📓",
    fondo: "rgba(255,107,107,0.1)",
    tienda: "amazon",
    enlace: "#"
  },
  {
    id: 3,
    titulo: "Pack 30 Posts para Instagram — Negocios",
    categoria: "Redes Sociales",
    descripcion: "Plantillas editables en Canva para impulsar tu marca en Instagram y Facebook.",
    precio: "$6.99",
    emoji: "📱",
    fondo: "rgba(26,107,138,0.1)",
    tienda: "etsy",
    enlace: "#"
  },
  {
    id: 4,
    titulo: "Kit Carruseles Educativos — 10 Temas",
    categoria: "Carruseles",
    descripcion: "10 carruseles listos para publicar en Instagram. Perfectos para coaches y formadores.",
    precio: "$8.99",
    emoji: "🎠",
    fondo: "rgba(160,114,90,0.1)",
    tienda: "hotmart",
    enlace: "#"
  },
  {
    id: 5,
    titulo: "Guía PDF — Cómo Vender Productos Digitales",
    categoria: "Infoproducto",
    descripcion: "Estrategia paso a paso para lanzar y escalar tus productos en Etsy, Amazon KDP y más.",
    precio: "$9.99",
    emoji: "📘",
    fondo: "rgba(46,196,182,0.1)",
    tienda: "hotmart",
    enlace: "#"
  },
  {
    id: 6,
    titulo: "Pack Colorear Adultos — Mandalas Zen",
    categoria: "Colorear",
    descripcion: "30 mandalas anti-estrés de alta resolución. Incluye licencia para reventa en KDP.",
    precio: "$5.99",
    emoji: "🔯",
    fondo: "rgba(255,107,107,0.1)",
    tienda: "amazon",
    enlace: "#"
  }
];

/* ── Renderizar productos ── */
function renderProductos() {
  const grid = document.getElementById('productos-grid');
  if (!grid) return;

  grid.innerHTML = CATALOGO.map(p => `
    <div class="producto-card" data-id="${p.id}">
      <div class="producto-img" style="background:${p.fondo}">${p.emoji}</div>
      <div class="producto-body">
        <p class="producto-categoria">${p.categoria}</p>
        <h3>${p.titulo}</h3>
        <p>${p.descripcion}</p>
        <div class="producto-footer">
          <span class="precio">${p.precio}</span>
          <a href="${p.enlace}" class="btn-comprar" target="_blank" rel="noopener">Comprar →</a>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── Formulario de contacto ── */
function initForm() {
  const form = document.getElementById('form-contacto');
  const feedback = document.getElementById('form-feedback');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = form.nombre.value.trim();
    const email  = form.email.value.trim();

    if (!nombre || !email) {
      mostrarFeedback('Por favor completa tu nombre y correo. 😊', 'var(--coral)');
      return;
    }
    if (!email.includes('@')) {
      mostrarFeedback('El correo no parece válido. Revísalo.', 'var(--coral)');
      return;
    }

    mostrarFeedback(`¡Gracias ${nombre}! Te responderé pronto. ✨`, 'var(--turquesa)');
    form.reset();
  });

  function mostrarFeedback(msg, color) {
    feedback.textContent = msg;
    feedback.style.color = color;
    feedback.style.display = 'block';
    setTimeout(() => { feedback.style.display = 'none'; }, 5000);
  }
}

/* ── Animación de entrada (Intersection Observer) ── */
function initAnimaciones() {
  const style = document.createElement('style');
  style.textContent = `
    .fade-in { opacity: 0; transform: translateY(24px); transition: opacity 0.55s ease, transform 0.55s ease; }
    .fade-in.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.producto-card, .servicio-card, .tienda-card, .metrica'
  );
  targets.forEach(el => el.classList.add('fade-in'));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => obs.observe(el));
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  renderProductos();
  initForm();
  initAnimaciones();
});
