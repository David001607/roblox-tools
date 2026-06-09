# Roblox Tools

Roblox Tools es una web hecha con HTML, CSS y JavaScript puro para creadores y jugadores de Roblox. Reune calculadoras, generadores y utilidades de planificacion que funcionan localmente y, en la mayoria de casos, tambien offline como PWA.

## Funciones

- Calculadoras de Robux, euros, comision de Roblox, DevEx, ventas, Premium Payouts y objetivos.
- Generadores de nombres, descripciones, ideas de juego y prompts para Codex.
- Centro de Creacion Roblox con estimador de juego, ideas de monetizacion y checklist de publicacion.
- Seccion de Feedback y Bugs con generacion de reporte, copia y acceso rapido a GitHub Issues.
- Botones de copia, estados visuales y soporte PWA instalable.

## Como abrirlo localmente

Opcion simple:

1. Abre la carpeta del proyecto.
2. Sirve el contenido con un servidor estatico local.
3. Abre `http://localhost:8000` o la URL equivalente en tu navegador.

Ejemplo con Python:

```bash
python3 -m http.server 8000
```

Tambien puedes abrir `index.html` directamente, pero la instalacion PWA y el service worker requieren `http://localhost` o `https`.

## Como publicarlo en GitHub Pages

1. Sube el proyecto a un repositorio de GitHub.
2. Ve a `Settings > Pages`.
3. En `Build and deployment`, elige desplegar desde la rama principal.
4. Selecciona la carpeta raiz (`/root`) si el proyecto esta en la base del repo.
5. Guarda y espera a que GitHub Pages publique el sitio.

Si usas GitHub Pages, actualiza en `app.js` la constante:

```js
const GITHUB_REPO_URL = "https://github.com/TU_USUARIO/roblox-tools/issues/new";
```

## Como reportar bugs

Tienes dos formas:

1. Desde la propia web, en la seccion `Feedback y Bugs`, genera un reporte y copialo.
2. Usa el boton `Abrir issue en GitHub` para abrir una incidencia prellenada.

Si no tienes GitHub, copia el reporte y enviaselo al creador.

## Notas

- La aplicacion funciona sin backend.
- No usa APIs externas para sus herramientas principales.
- No esta afiliada oficialmente con Roblox.

## Historial de versiones

- `v1.2.0`: herramientas para creadores, DevEx, generador de actualizaciones, recompensas diarias y planificador de monetizacion.
- `v1.1.0`: feedback, checklist, mas generadores y mejoras offline.
- `v1.0.0`: primera version publica.

## Ultima actualizacion

- `2026-06-09`
