# Mi Inicio — Página de inicio acogedora

Web estática para usar como página de inicio del navegador.

## Características
- Reloj y fecha en español
- Marcadores: añadir y eliminar (se guardan en el navegador)
- Tema: claro / oscuro / igual que el sistema
- 5 colores de acento configurables
- El tiempo en cualquier ubicación (API gratuita de Open-Meteo, sin clave)
- Todo se guarda en localStorage, sin cuentas ni servidores

## Uso
1. Descarga la carpeta completa.
2. Abre `index.html` y configúrala como página de inicio del navegador:
   - Chrome/Edge: Ajustes → Al iniciar → Abrir una página específica
   - Firefox: Ajustes → Inicio → Página de inicio
3. Para que todo funcione al 100% (sin restricciones de fichero local),
   sírvela con un servidor simple:
   `python3 -m http.server 8080` y usa `http://localhost:8080`
