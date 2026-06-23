# TaskMaster Pro 📋 - Tablero Kanban Inteligente

**TaskMaster Pro** es una aplicación de gestión de proyectos y tareas estilo Kanban de alto rendimiento. Construida con JavaScript vanila (puro), implementa el motor nativo de arrastre del navegador para ofrecer una experiencia fluida, rápida y responsiva.

Desarrollada bajo estándares profesionales enfocados en la arquitectura limpia, separación de responsabilidades y diseño de interfaces moderno.

🚀 **Link de la Aplicación en Vivo:** [Ver Tablero Kanban en Vivo](https://jfdevstudio.github.io/taskmaster-pro/)

---

## 🛠️ Tecnologías y Conceptos Dominados

* **HTML5 Semántico & Data-Attributes:** Estructuración avanzada utilizando atributos `data-*` para optimizar la transferencia de estados en el DOM.
* **HTML5 Drag and Drop API:** Flujo completo de interacción nativa (`dragstart`, `dragover`, `dragleave`, `drop`) sin librerías externas pesadas.
* **CSS Grid & Flexbox:** Sistema de diseño bidimensional responsivo y fluido adaptado a dispositivos móviles y de escritorio.
* **JavaScript Modular (ES6+):** Separación estricta entre el módulo de datos/persistencia (`storage.js`) y la interfaz de usuario/eventos (`app.js`).
* **Seguridad (Sanitización XSS):** Limpieza activa de entradas del usuario para bloquear ejecuciones de código malicioso.

## 🧠 Flujo de la Arquitectura

El sistema utiliza un flujo unidireccional de datos centralizado en un estado global:
1. El usuario interactúa con la UI (Crea, borra o arrastra una tarjeta).
2. Los controladores de eventos capturan la acción y mutan el estado en `storage.js`.
3. El estado se sincroniza de forma transparente con `LocalStorage`.
4. El motor vuelve a leer el estado fresco y repinta de manera limpia el tablero (`renderBoard`).

---

## 🧑‍💻 Instalación Local

Si deseas ejecutar este proyecto localmente:

1. Clona este repositorio:
   ```bash
   git clone [https://github.com/JFDevStudio/taskmaster-pro.git](https://github.com/JFDevStudio/taskmaster-pro.git)
