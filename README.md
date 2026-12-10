# StickStudio para Windows

Este paquete incluye:
- `app/index.html`: Interfaz rediseñada en formato escritorio con barra lateral izquierda, panel principal de métricas y estado, progreso por bloques/sub-escenas, tabla de escenas, filtro de políticas de YouTube, miniatura 16:9 y exportación (.docx, .pptx, .pdf, .txt).
- `electron/main.js` y `electron/preload.js`: Contenedor nativo de escritorio para Windows con controles de minimizar, maximizar y cerrar.
- `package.json` y `scripts/build-windows.bat`: Scripts para ejecutar en desarrollo (`npm start`) o generar el instalador/portable de Windows (`npm run build:win`).
