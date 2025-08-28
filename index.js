import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch"; 
import { containsBanned } from "./filter.js";

const app = express();
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { mensaje } = req.body;

    if (!mensaje || typeof mensaje !== "string") {
      return res.status(400).json({ error: "Falta el campo 'mensaje' o no es string." });
    }

    if (containsBanned(mensaje)) {
      return res.status(400).json({ error: "Tu mensaje contiene palabras inapropiadas." });
    }

    const OLLAMA_HOST = "http://localhost:11434";
    const MODEL = "gemma3:1b"; 
    const payload = {
      model: MODEL,
      prompt: mensaje,
      stream: false
    };

    const response = await fetch(`${OLLAMA_HOST}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error("Error al comunicarse con Ollama.");
    }

    const data = await response.json();

    
    const reply = String(data.response || "");
    if (containsBanned(reply)) {
      return res.status(400).json({ error: "La respuesta de la IA contiene palabras inapropiadas." });
    }

    res.json({ response: reply });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al comunicarse con el servicio de IA (Ollama)." });
  }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
