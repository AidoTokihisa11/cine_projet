import { query } from '../db.js';

// Récupérer les avis d'un film spécifique
export const listReviews = async (req, res) => {
  try {
    const filmId = req.params.id;
    const result = await query('SELECT * FROM reviews WHERE film_id = $1 ORDER BY created_at DESC', [filmId]);
    res.json(result.rows);
  } catch (error) {
    console.log('Erreur listReviews:', error);
    res.status(500).json({ error: "Erreur récupération critiques" });
  }
};

// Récupérer toutes les critiques
export const listAllReviews = async (req, res) => {
  try {
    const result = await query(
      'SELECT r.*, f.title as film_title FROM reviews r JOIN films f ON r.film_id = f.id ORDER BY r.created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.log('Erreur listAllReviews:', error);
    res.status(500).json({ error: "Erreur récupération toutes critiques" });
  }
};

// Récupérer une critique par ID
export const getReview = async (req, res) => {
  try {
    const reviewId = req.params.id;
    const result = await query(
      'SELECT r.*, f.title as film_title FROM reviews r JOIN films f ON r.film_id = f.id WHERE r.id = $1',
      [reviewId]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Critique non trouvée" });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.log('Erreur getReview:', error);
    res.status(500).json({ error: "Erreur récupération critique" });
  }
};

// Créer un avis pour un film via l'URL /films/:id/reviews
export const createReview = async (req, res) => {
  try {
    console.log('⭐ Création nouvelle critique...');
    const filmId = req.body.film_id || req.params.id;
    const author = req.body.author;
    const rating = req.body.rating;
    const comment = req.body.comment || 'Pas mal';
    
    // Petites vérifications basiques
    if (!author) {
      return res.status(400).json({ 
        success: false,
        error: "Auteur requis" 
      });
    }
    
    if (!rating || rating < 0 || rating > 5) {
      return res.status(400).json({ 
        success: false,
        error: "Note entre 0 et 5 requise" 
      });
    }
    
    const result = await query(
      'INSERT INTO reviews (film_id, author, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
      [filmId, author, rating, comment]
    );
    
    console.log('✅ Critique créée:', author, rating + '/5');
    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.log('Erreur createReview:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur création critique" 
    });
  }
};

// Fonction principale pour créer un avis (utilisée par l'interface)
export const createReviewDirect = async (req, res) => {
  try {
    console.log('⭐ Création critique directe...');
    const filmId = req.body.film_id;
    const author = req.body.author;
    const rating = req.body.rating;
    const comment = req.body.comment || 'Pas mal';
    
    // Je vérifie les données importantes
    if (!filmId) {
      return res.status(400).json({ 
        success: false,
        error: "film_id requis" 
      });
    }
    
    if (!author) {
      return res.status(400).json({ 
        success: false,
        error: "Auteur requis" 
      });
    }
    
    if (!rating || rating < 0 || rating > 5) {
      return res.status(400).json({ 
        success: false,
        error: "Note entre 0 et 5 requise" 
      });
    }
    
    const result = await query(
      'INSERT INTO reviews (film_id, author, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
      [filmId, author, rating, comment]
    );
    
    console.log('✅ Critique directe créée:', author, rating + '/5');
    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.log('Erreur createReviewDirect:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur création critique" 
    });
  }
};

// Supprimer un avis
export const deleteReview = async (req, res) => {
  try {
    const reviewId = req.params.id;
    
    const result = await query('DELETE FROM reviews WHERE id = $1 RETURNING *', [reviewId]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Critique non trouvée" });
    }

    res.status(204).end();
  } catch (error) {
    console.log('Erreur deleteReview:', error);
    res.status(500).json({ error: "Erreur suppression critique" });
  }
};