# Facultad de Ciencias Sociales — Sitio Web del Nuevo Programa Académico

Este proyecto implementa un sitio web informativo y accesible para promover la **Licenciatura en Políticas Públicas y Desarrollo Social** de la Facultad de Ciencias Sociales, aplicando diseño **Mobile First**, **Bootstrap 5**, criterios de **accesibilidad web** y **usabilidad**.

## Estructura del proyecto
- `index.html`: Página principal con presentación del programa, indicadores clave, carrusel de actividades y ejes formativos.
- `plan-estudios.html`: Página interna con estructura curricular por etapas (acordeón), competencias del egresado y llamado a postular.
- `admision.html`: Página interna con requisitos de admisión, orientaciones de accesibilidad y formulario de consulta validado.
- `css/styles.css`: Estilos personalizados bajo enfoque Mobile First, variables de alto contraste y estados de foco visibles para teclado.
- `js/main.js`: Validación de campos del formulario, mensajes de error claros y retroalimentación accesible (`aria-invalid`, `role="alert"`, `aria-live`).

## Accesibilidad y usabilidad (resumen)
- Carrusel sin reproducción automática, con indicadores y controles etiquetados.
- Formulario con `label`, `autocomplete`, errores vinculados con `aria-describedby`, `aria-invalid`, resumen en `role="alert"` y confirmación en `role="status"`.
- Contrastes verificados (WCAG 2.1 AA); breadcrumb con colores propios para superar 4.5:1.
- Foco visible, enlace "Saltar al contenido", `prefers-reduced-motion` y `scroll-padding-top` por el header fijo.
- Auditoría con axe-core: 0 violaciones en las tres páginas.

## Antes de entregar
Renombra la carpeta y el comprimido a `PA1_TuApellido` y completa tu nombre en el PDF.
