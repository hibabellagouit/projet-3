import { describe, it } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "../src/server.js";

describe("GET /api/weather", () => {
  it("200 — ville connue", async () => {
    const res = await request(app).get("/api/weather").query({ city: "Paris" });
    assert.equal(res.status, 200);
    assert.equal(res.body.city, "Paris");
    assert.ok(typeof res.body.temperature === "number");
  });

  it("200 — autre ville", async () => {
    const res = await request(app).get("/api/weather").query({ city: "Lyon" });
    assert.equal(res.status, 200);
    assert.equal(res.body.humidity, 65);
  });

  it("404 — ville inconnue", async () => {
    const res = await request(app).get("/api/weather").query({ city: "Tokyo" });
    assert.equal(res.status, 404);
    assert.match(res.body.error, /inconnue/i);
  });

  it("400 — city manquant", async () => {
    const res = await request(app).get("/api/weather");
    assert.equal(res.status, 400);
  });

  it("400 — city vide", async () => {
    const res = await request(app).get("/api/weather").query({ city: "   " });
    assert.equal(res.status, 400);
  });
});
