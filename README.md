# proyecto-m3

Versión con interfaz gráfica del proyecto de consola del Módulo 3. La aplicación mantiene la lógica principal de calculadora, cursos, filtros, registro y resumen por categorías, pero reemplaza la interacción con `prompt()`, `alert()` y `console.log()` por una interfaz en HTML, CSS y JavaScript modular.

## Estructura

```text
proyecto-m3/
├── proyecto-m3.html
├── assets/
│   └── styles/
│       ├── base.css
│       ├── layout.css
│       └── components.css
└── src/
    ├── app/
    ├── core/
    ├── data/
    └── ui/
```

## Módulos

- `src/data/courses.js`: datos base de cursos y estado inicial de plataforma.
- `src/core/calculator.js`: operaciones matemáticas y selección de operación.
- `src/core/courses.js`: listado, filtros y resumen por categorías.
- `src/core/users.js`: validación y creación de usuarios.
- `src/app/state.js`: estado central en memoria.
- `src/ui/render.js`: renderizado de estadísticas, cursos, resúmenes y mensajes.
- `src/ui/events.js`: eventos del DOM y enlace entre UI y lógica.
- `src/app/main.js`: inicialización general.

## Mejoras aplicadas

- Separación de responsabilidades.
- Funciones reutilizables y puras en la capa de lógica.
- UI responsive con HTML semántico.
- Tema claro/oscuro.
- Validaciones visuales.
- Estructura lista para seguir escalando.

## Ejecución

1. Abre `proyecto-m3.html` en el navegador.
2. Usa la calculadora, el registro y los filtros de cursos desde la interfaz.
3. Revisa el panel de actividad para ver mensajes del sistema.
