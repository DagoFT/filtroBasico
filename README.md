# Proyecto Chat Académico con Filtrado de Contenido

Este proyecto es un servidor Node.js que permite interactuar con un modelo de IA para generar respuestas académicas, asegurando que los mensajes y las respuestas no contengan lenguaje inapropiado ni insultos. Incluye un sistema de filtrado inteligente con listas de palabras prohibidas, slurs y frases permitidas (allowlist) para contextos académicos.

## Características

- Endpoint `/api/chat` para enviar preguntas académicas y recibir respuestas generadas por IA.
- Filtrado de palabras inapropiadas, slurs y contexto de insulto.
- Allowlist de frases académicas que contienen palabras potencialmente ambiguas.
- Compatible con la API de Ollama.
- Mock mode opcional para pruebas sin conexión al servicio de IA.
- Logging básico de peticiones para debugging.
- Filtrado de salida de la IA para prevenir generación de contenido ofensivo.

## Requisitos

- Node.js >= 18
- Servidor Ollama corriendo localmente
- Dependencias: express, body-parser, node-fetch, dotenv (opcional)

## Instalación

1. Clonar el repositorio
2. Instalar dependencias con npm
3. Configurar variables de entorno opcionales: puerto, host de Ollama, modelo, mock mode, timeout

## Uso

1. Iniciar el servidor
2. Health check disponible en `/`
3. Endpoint de chat en `/api/chat` que recibe un mensaje académico y devuelve respuesta filtrada
4. La IA no responderá si el mensaje contiene palabras inapropiadas

## Estructura del Proyecto

- `index.js`: Servidor principal
- `filter.js`: Lógica de filtrado de palabras y slurs
- `package.json`: Dependencias y scripts
- `.env`: Configuración opcional
- `README.md`: Documentación

## Personalización

- Editar `bannedWords` y `bannedSlurs` en `filter.js` para palabras prohibidas
- Editar `allowedPhrases` para incluir expresiones académicas legítimas
- Modificar `insultContextPatterns` para ajustar detección de insultos contextuales

## Notas

- Diseñado para filtrar lenguaje ofensivo y racista, evitando bloquear contextos académicos legítimos
- Mantener actualizadas las listas de palabras y frases para mejorar la precisión
- Mock mode útil para desarrollo sin depender de Ollama

## Licencia

Uso educativo y personal. Ajustar licencia según necesidades de redistribución.
