# AI Web Security Auditor

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)
![React](https://img.shields.io/badge/React-18%2B-blue.svg)
![Vite](https://img.shields.io/badge/Vite-5.0-purple.svg)
![Author](https://img.shields.io/badge/Author-keybyitaliano-black.svg)

**AI Web Security Auditor** es una aplicación full stack defensiva orientada a la ciberseguridad web y a la prevención de riesgos comunes en aplicaciones modernas e integraciones con Inteligencia Artificial. El sistema realiza análisis automáticos en tiempo real de dos fuentes principales: URLs públicas (revisando cabeceras HTTP de seguridad como `CORS`, `Content-Security-Policy`, `HSTS` y mitigando riesgos SSRF) y fragmentos de código o archivos de configuración (identificando y enmascarando claves de API, tokens y credenciales expuestas).

## Características Principales

* Estética Strict Dark Mode con interfaz minimalista de pantalla completa en negro absoluto (`#050505`), optimizada sin barras de desplazamiento visibles.
* Componentes de UI modernos con iconos de `lucide-react` e indicación semántica de colores (verde para estados seguros, naranja o rojo para hallazgos y alertas).
* Escaneo defensivo de URLs con verificación de cabeceras de seguridad y prevención SSRF mediante bloqueo estricto de direcciones locales y redes privadas (`localhost`, `127.0.0.1`, rangos IP internos).
* Análisis y enmascaramiento de código con detección de patrones de secretos expuestos y enmascaramiento automático para proteger las credenciales en pantalla.
* Aviso legal integrado con modal inicial obligatorio al entrar con Términos y Condiciones de Uso Defensivo y Política de Privacidad, accesible en todo momento mediante un botón de acceso superior.

## Requisitos Previos

Asegúrate de tener instalados los siguientes componentes en tu sistema:

* **Node.js** (versión 18.x o superior recomendada)
* **npm** (incluido junto con Node.js)

## Puesta en Marcha e Instalación

El proyecto está estructurado en dos partes independientes: **Backend** (puerto `5000`) y **Frontend** (puerto `5173`). Ambos deben estar corriendo simultáneamente en dos terminales distintas.

### 1. Iniciar el Backend

1. Abre una terminal y navega hasta la carpeta del backend:
   ```bash
   cd backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Arranca el servidor Express:
   ```bash
   npm start
   ```
4. Verifica que en la terminal aparezca el mensaje indicando que el servidor escucha en el puerto `5000` (puedes comprobarlo visitando `http://localhost:5000/health`). Mantén esta terminal abierta.

### 2. Iniciar el Frontend

1. Abre una segunda terminal y navega hasta la carpeta del frontend:
   ```bash
   cd frontend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo de Vite:
   ```bash
   npm run dev
   ```
4. Abre la dirección indicada en el navegador (habitualmente `http://localhost:5173/`). Mantén esta terminal abierta.

## Guía de Uso Paso a Paso

1. **Aceptar Términos y Privacidad:** Al abrir la aplicación por primera vez, se desplegará el modal con el aviso legal. Lee los términos defensivos, marca la casilla de verificación y pulsa **Continuar a la Aplicación**. Puedes consultar estos términos en cualquier momento haciendo clic en el botón **Aviso Legal y Privacidad** en la esquina superior derecha.
2. **Escanear una URL:** Asegúrate de estar en la pestaña **Escanear URL**, introduce una URL pública válida (por ejemplo: `https://example.com`) y haz clic en **Escanear URL**. El sistema auditará las cabeceras HTTP de respuesta y los posibles datos expuestos.
3. **Escanear un Fragmento de Código:** Cambia a la pestaña **Escanear Código**, pega un extracto de código, archivo de configuración o código fuente de prueba en el área de texto y haz clic en **Analizar Código**. La aplicación buscará coincidencias de credenciales (como tokens o API Keys) y devolverá los resultados enmascarando las coincidencias.
4. **Interpretación del Reporte:** El **Estado General** muestra si el análisis es `Seguro` o requiere `Atención requerida` junto con el número total de hallazgos, y las **Tarjetas de Hallazgos** detallan cada vulnerabilidad encontrada clasificándola por **Severidad** (`Alta`, `Media-Alta`, `Media`, `Baja-Media`, `Baja`) con coincidencia enmascarada, impacto potencial y solución recomendada.

## Estructura del Proyecto

```text
ai-web-security-auditor/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── scanners/
│   │   └── server.js
│   ├── package.json
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── .gitignore
└── README.md
```

## Uso Responsable y Descargo de Responsabilidad

Esta herramienta ha sido creada exclusivamente con fines defensivos, educativos y de auditoría interna. Debe utilizarse únicamente sobre entornos, dominios o archivos sobre los cuales se posea la propiedad o la autorización explícita del propietario, y nunca para escanear objetivos no autorizados ni para actividades maliciosas. Los resultados ofrecidos son comprobaciones basadas en reglas y no sustituyen una auditoría de ciberseguridad profesional ni una prueba de penetración (pentest) completa.

## Derechos de Autor

© 2026 **AI Web Security Auditor** — Todos los derechos reservados | **keybyitaliano**