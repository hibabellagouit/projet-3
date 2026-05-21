import express from "express";
import { pathToFileURL } from "node:url";

const app = express();
const PORT = process.env.PORT || 3000;

const WEATHER = {
  Paris: { temperature: 14, humidity: 72, condition: "Nuageux" },
  Lyon: { temperature: 16, humidity: 65, condition: "Ensoleillé" },
  Marseille: { temperature: 19, humidity: 58, condition: "Vent léger" },
};

app.use((_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

app.get("/api/weather", (req, res) => {
  const city = typeof req.query.city === "string" ? req.query.city.trim() : "";

  if (!city) {
    return res.status(400).json({ error: "Paramètre city requis" });
  }

  const data = WEATHER[city];
  if (!data) {
    return res.status(404).json({ error: `Ville inconnue: ${city}` });
  }

  res.json({ city, ...data });
});

export { app };

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  app.listen(PORT, () => console.log(`API sur :${PORT}`));
}
