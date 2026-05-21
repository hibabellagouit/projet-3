# Dashboard météo (Niveau 3)

API Express + front HTML/JS, 3 villes : Paris, Lyon, Marseille.

## Lancer

```bash
docker compose up --build
```

- Front : http://localhost:8080
- API : http://localhost:3000/api/weather?city=Paris

## Tests API

```bash
cd backend && npm install && npm test
```

## Dev local (sans Docker)

```bash
cd backend && npm install && npm start
# Ouvrir frontend/index.html via un serveur avec proxy, ou utiliser Docker.
```
