import { Router } from "express";
import { listFilms, getFilm, createFilm, updateFilm, deleteFilm } from "../controllers/filmsController.js";
import { listReviews, createReview } from "../controllers/reviewsController.js";

const router = Router();

// Routes films simples
router.get("/", listFilms);                    // Récupérer tous les films
router.get("/:id", getFilm);                   // Récupérer un film par ID
router.post("/", createFilm);                  // Créer un nouveau film
router.put("/:id", updateFilm);                // Modifier un film
router.delete("/:id", deleteFilm);             // Supprimer un film

// Routes critiques d'un film
router.get("/:id/reviews", listReviews);       // Récupérer les critiques d'un film
router.post("/:id/reviews", createReview);     // Ajouter une critique à un film

export default router;
