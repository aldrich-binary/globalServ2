# Componentes de Global Bank

Este proyecto ha sido convertido desde Pug a JSX y componentizado para Next.js.

## Estructura de Componentes

### 1. **TopBanner** (`src/components/TopBanner.tsx`)

Banner verde superior con mensaje promocional.

### 2. **Navbar** (`src/components/Navbar.tsx`)

Barra de navegación responsive con:

- Logo
- Menú de navegación (Desktop)
- Botón de inicio de sesión
- Menú móvil hamburguesa (con estado React)

### 3. **HeroSection** (`src/components/HeroSection.tsx`)

Sección hero principal con:

- Título grande
- Subtítulo
- Botón CTA
- Imagen de tarjeta
- Elementos decorativos (estrellas)

### 4. **WhyUsSection** (`src/components/WhyUsSection.tsx`)

Sección "Por qué nosotros" con:

- 3 tarjetas con imágenes
- Efecto hover de zoom en imágenes
- Enlaces "Conoce más"

### 5. **FeaturesSection** (`src/components/FeaturesSection.tsx`)

Sección de características con:

- Tarjeta principal grande
- 2 tarjetas secundarias
- Integración con logos de marcas

### 6. **SecureAccessSection** (`src/components/SecureAccessSection.tsx`)

Sección de acceso seguro con:

- Contenido de texto con lista de características
- Imagen ilustrativa

### 7. **TestimonialCard** (`src/components/TestimonialCard.tsx`)

Componente reutilizable para tarjetas de testimonios con:

- Avatar
- Nombre y usuario
- Contenido del testimonio
- Likes y comentarios

### 8. **TestimonialsSection** (`src/components/TestimonialsSection.tsx`)

Grid de testimonios con:

- 4 columnas responsive
- Botón "Mostrar más" (con estado React)
- Overlay de gradiente

### 9. **BillingSection** (`src/components/BillingSection.tsx`)

Sección de facturación con:

- Tabs interactivos (con estado React)
- Imágenes dinámicas según tab seleccionado

### 10. **CTASection** (`src/components/CTASection.tsx`)

Sección de llamada a la acción final

### 11. **Footer** (`src/components/Footer.tsx`)

Footer completo con:

- Logo y descripción
- Enlaces de navegación
- Redes sociales
- Copyright

## Características Técnicas

### Estado y Interactividad

Los siguientes componentes usan `'use client'` para manejar estado:

- **Navbar**: Menú móvil (toggle)
- **TestimonialsSection**: Botón "Mostrar más"
- **BillingSection**: Tabs activos

### Estilos Personalizados

El archivo `globals.css` incluye:

- Clases personalizadas de Tailwind
- Gradientes custom
- Fuentes personalizadas (Playfair Display, Clash Grotesk)
- Border radius extendidos (5xl, 6xl, 7xl)
- Letter-spacing personalizado

### Fuentes

- **Playfair Display**: Para títulos (font-heading)
- **Clash Grotesk**: Para texto del cuerpo (font-body)

## Imágenes y Assets

**Nota importante**: Este proyecto requiere los siguientes assets en la carpeta `public/`:

### Estructura de carpetas requerida:

```
public/
├── images/
│   ├── logo.svg
│   └── logo-dark.svg
└── template-assets/
    ├── images/
    │   ├── headers/
    │   │   ├── star.svg
    │   │   ├── star2.svg
    │   │   ├── card-half.png
    │   │   ├── layer-blur.svg
    │   │   └── lines2.svg
    │   ├── cards/
    │   │   ├── bg-image1.png
    │   │   ├── bg-image2.png
    │   │   ├── bg-image3.png
    │   │   └── avatar{2-11}.png
    │   ├── features/
    │   │   ├── dashboard.png
    │   │   ├── dashboard2.png
    │   │   ├── dashboard3.png
    │   │   ├── cards.png
    │   │   ├── card2.png
    │   │   ├── checked.svg
    │   │   ├── bg-gray.png
    │   │   ├── bg-gray-2.png
    │   │   └── bg-blur.png
    │   ├── footers/
    │   │   ├── twitter.svg
    │   │   ├── instagram.svg
    │   │   └── tiktok.svg
    │   └── application-section/
    │       └── lines2.png
    └── logos/
        └── brands/
            ├── figma.svg
            ├── notion.svg
            ├── slack.svg
            ├── spotify.svg
            ├── twitter.svg
            └── desktop.svg
```

## Cómo usar

1. Instala las dependencias:

```bash
npm install
# o
bun install
```

2. Asegúrate de tener todos los assets en la carpeta `public/`

3. Ejecuta el servidor de desarrollo:

```bash
npm run dev
# o
bun dev
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## Personalización

### Cambiar colores

Edita `src/app/globals.css` para modificar:

- Colores de fondo
- Gradientes
- Colores de tema

### Modificar contenido

Cada componente es independiente, puedes:

- Cambiar textos directamente en cada componente
- Modificar las URLs de las imágenes
- Añadir o quitar secciones en `src/app/page.tsx`

### Añadir nuevas secciones

Simplemente crea un nuevo componente en `src/components/` y agrégalo a `page.tsx`
