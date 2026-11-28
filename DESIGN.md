---
name: Danilore Invitaciones
description: Sistema editorial luminoso en marfil, espresso y terracota para invitaciones digitales interactivas en el Perú.
colors:
  terracotta: "#a65236"
  terracotta-deep: "#8b4128"
  espresso: "#241b17"
  espresso-deep: "#1a120f"
  gold-dark: "#8b6520"
  gold-light: "#dfc07b"
  ivory: "#faf7f2"
  ivory-card: "#fffdfa"
  sand: "#f2ece3"
  blush: "#f6ece6"
  ink-muted: "#5c514b"
  ivory-ink: "#f9f4ec"
  ivory-muted: "#d3c8be"
  border-warm: "#e5dcd0"
  wa-green: "#1d6c52"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "4.4rem"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "3.1rem"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.84rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "4px"
  md: "10px"
  lg: "14px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "24px"
  lg: "42px"
  xl: "88px"
components:
  button-terracotta:
    backgroundColor: "{colors.terracotta}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "46px"
  button-espresso:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.ivory-ink}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "46px"
  button-outline-espresso:
    backgroundColor: "transparent"
    textColor: "{colors.espresso}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "46px"
  event-card:
    backgroundColor: "{colors.ivory-card}"
    textColor: "{colors.espresso}"
    rounded: "{rounded.md}"
    padding: "26px 24px"
  plan-card:
    backgroundColor: "{colors.ivory-card}"
    textColor: "{colors.espresso}"
    rounded: "{rounded.md}"
    padding: "32px 26px 28px"
---

# Design System: Danilore Invitaciones

## Overview

**Creative North Star: "Papelería Editorial Luminosa"**

El sistema visual de Danilore Invitaciones combina la calidez táctil de la papelería fina de celebraciones —lienzos en marfil luminoso, arena cálida y rubor suave— con una tipografía editorial de serif amplia con cursivas expresivas y dos bandas de contraste en espresso profundo para destacar capacidades clave y el cierre comercial.

En lugar de abrumar al comprador desde el primer segundo con tablas administrativas oscuras, la jerarquía prioriza primero la emoción y belleza del producto real en celular, seguido por los tipos de celebración, las capturas reales de la invitación y el panel `Control de Invitados`, y finalmente planes claros en soles rumbo a WhatsApp.

**Key Characteristics:**
- Lienzo dominante luminoso (`#faf7f2`) con alternancia suave hacia arena (`#f2ece3`) y rubor (`#f6ece6`).
- Contraste controlado en espresso profundo (`#241b17` / `#1a120f`) reservado para la grilla arquitectónica de funciones y el cierre.
- Tipografía editorial expresiva con `Cormorant Garamond` en cursiva para énfasis, `Manrope` con piso mínimo de `12px` en UI y `JetBrains Mono` acotado a códigos `?id=`.
- Cero rótulos sobre titulares, cero emojis y cero marcos del navegador dentro de las capturas.

## Colors

### Primary
- **Terracota Editorial** (`terracotta`): Acción principal (`Ver demo real`, `Elegir Completa`, `Cotizar por WhatsApp`), énfasis tipográfico en cursiva e íconos principales.
- **Terracota Profunda** (`terracotta-deep`): Estados hover de botones primarios, enlaces subrayados sobre marfil y numeración editorial garantizando contraste `>= 4.5:1`.

### Secondary
- **Espresso Profundo** (`espresso` / `espresso-deep`): Tinta principal sobre marfil, marco del smartphone protagonista, banda arquitectónica de funciones, cierre dramático y botones oscuros.
- **Oro Champán y Bronce** (`gold-light` / `gold-dark`): Filetes sutiles, estrellas editoriales y acentos luminosos reservados sobre fondo oscuro (`gold-light`) o detalles finos (`gold-dark`) sin bajar contraste de lectura.

### Tertiary
- **Verde WhatsApp** (`wa-green`): Botón flotante de acceso directo a WhatsApp.

### Neutral
- **Marfil, Blanco Cálido, Arena y Rubor** (`ivory`, `ivory-card`, `sand`, `blush`): Fondos principales, tarjetas limpias y bandas alternadas.
- **Tintas Neutras Cálidas** (`ink-muted`, `ivory-ink`, `ivory-muted`, `border-warm`): Textos secundarios y divisores sutiles de 1px con contraste AA verificado.

### Named Rules
**The Luminous Canvas Rule.** El primer pantallazo, el catálogo de celebraciones, la vitrina real y los planes de precio viven sobre marfil y blanco cálido; los fondos espresso oscuros se reservan únicamente para contraste puntual.
**The Readable Scale Rule.** Ninguna etiqueta funcional baja de `12px` (`0.75rem`) y todos los pares texto/fondo mantienen contraste WCAG AA (`>= 4.5:1`).

## Typography

**Display Font:** `Cormorant Garamond` (con respaldo `Georgia, serif`)
**Body Font:** `Manrope` (con respaldo `system-ui, -apple-system, sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (con respaldo `ui-monospace, monospace`)

**Character:** `Cormorant Garamond` aporta elegancia celebratoria con cursivas cálidas en titulares y precios, mientras `Manrope` sostiene la lectura rápida en tarjetas, navegación y preguntas frecuentes.

### Hierarchy
- **Display** (`500`, `clamp(2.75rem, 5.2vw, 4.4rem)`, `1.08`): Titular principal del hero, siempre el elemento tipográfico de mayor escala en toda la página.
- **Headline** (`500`, `clamp(2rem, 3.8vw, 3.1rem)`, `1.08`): Titulares de cada sección principal.
- **Title** (`500`, `1.45rem–1.75rem`, `1.12`): Encabezados de categorías, funciones, pasos y paquetes.
- **Body** (`400–600`, `0.94rem–1.05rem`, `1.65`): Párrafos descriptivos y listas con medida máxima de `52–64ch`.
- **Label** (`500`, `0.84rem`): Códigos de enlace personalizado como `?id=LOR01`.

### Named Rules
**The True Hierarchy Rule.** El `<h1>` principal supera en tamaño a todo subtítulo o cifra posterior (`44px–70.4px` frente a `32px–49.6px` en `<h2>`).

## Layout

Contenedor centrado máximo de `1180px` con `24px` de respiro lateral (`20px` en móvil `<= 760px`). El flujo vertical sigue exactamente el orden del menú superior: Hero editorial (2 columnas aireadas) → Franja de cierre de idea → Eventos (grilla 3×2) → Demo real en vivo (conmutador accesible de 3 pestañas) → Funciones (grilla arquitectónica de 1px sobre espresso) → Planes (3 columnas en soles) → Cómo funciona (2 columnas) → Preguntas frecuentes (2 columnas) → Cierre y pie de página.

## Elevation & Depth

Se privilegia la estratificación tonal cálida (`ivory` vs `sand` vs `espresso`) acompañada de sombras ambientales suaves y difusas para el smartphone protagonista, tarjetas flotantes de prueba y el plan destacado.

### Shadow Vocabulary
- **Phone Hero** (`box-shadow: 0 32px 68px rgba(36, 27, 23, 0.2), 0 6px 14px rgba(36, 27, 23, 0.08)`): Marco de smartphone en el hero.
- **Card Resting** (`box-shadow: 0 14px 34px rgba(36, 27, 23, 0.07)`): Capturas reales y tarjetas en hover.
- **Floating Chip** (`box-shadow: 0 12px 28px rgba(36, 27, 23, 0.11)`): Etiquetas flotantes sobre la composición del hero.

### Named Rules
**The Soft Warm Shadow Rule.** Todas las sombras usan base espresso cálida con amplio desenfoque y sin bordes sólidos duros.

## Shapes

Esquinas sobrias y consistentes: `4px` (`sm`) en botones y pestañas; `10px` (`md`) en tarjetas de eventos, capturas, paquetes y fichas flotantes; `36px` en el marco del smartphone; y `999px` únicamente en insignias de estado (`Más elegido`) y botón flotante de WhatsApp.

## Components

### Buttons
- **Shape:** Rectángulos limpios (`4px` de radio) con altura mínima de `46px`.
- **Primary:** Botón terracota sólido (`#a65236`) con texto blanco nítido o botón espresso (`#241b17`) en cabecera.
- **Hover / Focus:** Elevación sutil de `2px`, transición exponencial y anillo de enfoque en terracota (`2px`, desplazamiento `3px`).
- **Secondary / Ghost:** Botones con borde sutil sobre marfil o borde claro translúcido sobre fondo espresso.

### Cards / Containers
- **Corner Style:** `10px`.
- **Background:** `#fffdfa` con borde `#e5dcd0` de `1px`.
- **Plan Highlight:** Borde de `1.5px` en terracota y sombra cálida para `Plan Completa`.

### Navigation
- **Style:** Barra fija translúcida (`rgba(250, 247, 242, 0.94)`) con `backdrop-filter: blur(14px)`, marca tipográfica `Danilore Invitaciones` y enlaces alineados 1:1 con las secciones; en móvil (`<= 760px`) se convierte en cajón desplegable que cierra al navegar, pulsar `Escape` o hacer clic fuera.

### Demo Showcase Switcher
- **Style:** Tres pestañas accesibles (`role="tablist"` con `aria-controls` y navegación por flechas `ArrowLeft`/`ArrowRight`) que muestran capturas limpias de apertura 3D, portada móvil, tarjeta `?id=LOR01`, regalos con Yape QR y panel `/admin`.

## Do's and Don'ts

### Do:
- **Do** mantener contraste WCAG AA (`>= 4.5:1`) en todos los textos, botones y etiquetas sobre marfil y espresso.
- **Do** conservar alturas táctiles mínimas de `44px` y tipografía funcional `>= 12px` (`15–16px` en lectura).
- **Do** presentar capturas limpias del producto real sin barras ni extensiones del navegador.
- **Do** alinear el orden de enlaces del menú con el orden real de las secciones de la página.

### Don't:
- **Don't** colocar tablas administrativas ni simuladores complejos en el hero de bienvenida.
- **Don't** usar textos decorativos sobre titulares, emojis ni íconos cuadrados apilados sobre subtítulos.
- **Don't** usar tonos dorados claros con bajo contraste (`< 3:1`) sobre fondos marfil o crema.
- **Don't** inventar demos de otros eventos, testimonios ni redes sociales no confirmadas.
