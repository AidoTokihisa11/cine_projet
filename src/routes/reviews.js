import { Router } from "express";
import { listAllReviews, getReview, deleteReview, listReviews, createReviewDirect } from "../controllers/reviewsController.js";

const router = Router();

// Routes critiques simples
router.get("/", listAllReviews);               // Récupérer toutes les critiques
router.get("/film/:id", listReviews);          // Récupérer les critiques d'un film
router.get("/:id", getReview);                 // Récupérer une critique par ID
router.post("/", createReviewDirect);          // Créer une nouvelle critique
router.delete("/:id", deleteReview);           // Supprimer une critique

export default router;
