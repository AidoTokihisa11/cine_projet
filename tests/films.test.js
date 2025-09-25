import request from "supertest";
import app from "../src/app.js";
import { pool } from "../src/db.js";

describe("Films API", () => {
  
  afterAll(async () => {
    await pool.end();
  });

  // Test GET /api/films
  it("should get all films", async () => {
    const res = await request(app).get("/api/films");
    
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  // Test POST /api/films
  it("should create a film", async () => {
    const newFilm = {
      title: "Test Film",
      director: "Test Director",
      year: 2023,
      genre: "Drama"
    };

    const res = await request(app)
      .post("/api/films")
      .send(newFilm);
    
    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe(newFilm.title);
    
    // Nettoyer
    if (res.body.data && res.body.data.id) {
      await request(app).delete(`/api/films/${res.body.data.id}`);
    }
  });

  // Test POST /api/films sans titre
  it("should reject film without title", async () => {
    const res = await request(app)
      .post("/api/films")
      .send({ director: "Test" });
    
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  // Test GET /api/films/:id
  it("should get film by id", async () => {
    // Créer un film
    const createRes = await request(app)
      .post("/api/films")
      .send({ title: "Test Film" });
    
    const filmId = createRes.body.data.id;

    // Le récupérer
    const getRes = await request(app).get(`/api/films/${filmId}`);
    
    expect(getRes.statusCode).toBe(200);
    expect(getRes.body.id).toBe(filmId);
    
    // Nettoyer
    await request(app).delete(`/api/films/${filmId}`);
  });

  // Test 404
  it("should return 404 for missing film", async () => {
    const res = await request(app).get("/api/films/99999");
    expect(res.statusCode).toBe(404);
  });
});
