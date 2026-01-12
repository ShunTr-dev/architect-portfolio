# Portafolio de Arquitecta

Portafolio web moderno para arquitecta especializada en reformas residenciales, construido con Astro, Tailwind CSS y Flowbite.

## 🚀 Características

- **Diseño Moderno y Responsivo**: Optimizado para todos los dispositivos
- **Rendimiento Óptimo**: Construido con Astro para máxima velocidad
- **Componentes Estilizados**: Utiliza Flowbite para componentes UI profesionales
- **Tailwind CSS**: Sistema de diseño personalizado con colores corporativos
- **Secciones Completas**:
    - Hero/Presentación personal
    - Sobre mí con información profesional
    - Galería de proyectos con placeholders
    - Formulario de contacto
    - Enlaces a redes sociales
    - Footer informativo

## 🛠️ Tecnologías

- [Astro](https://astro.build/) - Framework web moderno
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utility-first
- [Flowbite](https://flowbite.com/) - Biblioteca de componentes UI
- [TypeScript](https://www.typescriptlang.org/) - Tipado estático

## 📦 Instalación

1. Instalar dependencias:

```bash
npm install
```

2. Iniciar servidor de desarrollo:

```bash
npm run dev
```

3. Construir para producción:

```bash
npm run build
```

4. Previsualizar producción:

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
├── astro.config.mjs
├── package.json
├── tailwind.config.cjs
└── tsconfig.json
```

## 🎨 Personalización

### Colores

Los colores principales se pueden modificar en `tailwind.config.cjs`:

```javascript
colors: {
  primary: {
    // Modifica estos valores
    600: '#f0601d',
    // ...
  }
}
```

### Contenido

Edita `src/pages/index.astro` para personalizar:

- Nombre y descripción personal
- Proyectos en la galería
- Información de contacto
- Enlaces a redes sociales

### Imágenes

Las imágenes actuales son placeholders de Unsplash. Reemplázalas con:

1. Tus propias imágenes en la carpeta `public/`
2. Actualiza las rutas en `index.astro`

## 📱 Secciones

### Hero

Presentación impactante con llamadas a la acción

### Sobre Mí

Información profesional, especialidades y enlaces sociales

### Proyectos

Galería de 6 proyectos con tarjetas interactivas

### Contacto

Formulario de contacto e información de ubicación

## 🌐 Deployment

Este proyecto puede desplegarse en:

- [Vercel](https://vercel.com/)
- [Netlify](https://netlify.com/)
- [GitHub Pages](https://pages.github.com/)
- Cualquier hosting con soporte para sitios estáticos

## 📄 Licencia

Proyecto de plantilla libre para uso personal o comercial.

## 🤝 Contribuciones

¡Las sugerencias y mejoras son bienvenidas!
