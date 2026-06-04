# CreativeKizr

Realizo productos digitales, infoproductos para empresas, páginas para colorear, planner, post, carruseles, etc.

**Plataformas:** Hotmart · Amazon KDP · Etsy · eBay  
**Colores:** Azul `#1A6B8A` · Turquesa `#2EC4B6` · Coral `#FF6B6B` · Tierra `#A0725A`

---

## Estructura del Proyecto

```
CreativeKizr/
├── index.html              ← Landing page principal
├── assets/
│   ├── css/style.css       ← Estilos con paleta de marca
│   └── js/app.js           ← Catálogo de productos y lógica
├── catalog/
│   └── index.html          ← Herramienta de gestión de catálogo
└── canva-plugin/
    ├── app.js              ← Plugin de Canva (React)
    ├── package.json
    └── canva.config.js
```

## Landing Page

Abrir `index.html` en el navegador. Incluye hero, catálogo, servicios, links a tiendas y formulario de contacto.

## Gestión de Catálogo

Abrir `catalog/index.html`. Permite agregar/editar/eliminar productos, filtrar y exportar a CSV.

## Plugin de Canva

1. Crear app en [canva.com/developers](https://www.canva.com/developers/) y copiar el App ID en `canva-plugin/canva.config.js`
2. `cd canva-plugin && npm install && npm start`

## Personalización

- **URLs de tiendas:** reemplazar `href="#"` en `index.html` con tus enlaces reales
- **Productos:** editar el array `CATALOGO` en `assets/js/app.js`
- **Email:** ya configurado con `kizr03031987@gmail.com`
