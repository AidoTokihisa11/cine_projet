import { query } from '../db.js';

// Récupérer tous les films
export const listFilms = async (req, res) => {
  try {
    console.log('📋 Récupération de tous les films...');
    const result = await query('SELECT * FROM films ORDER BY id');
    console.log('✅ Films trouvés:', result.rows.length);
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.log('Erreur listFilms:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur récupération films" 
    });
  }
};

// Récupérer un film par ID
export const getFilm = async (req, res) => {
  try {
    const filmId = req.params.id;
    const result = await query('SELECT * FROM films WHERE id = $1', [filmId]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Film non trouvé" });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.log('Erreur getFilm:', error);
    res.status(500).json({ error: "Erreur récupération film" });
  }
};

// Créer un nouveau film
export const createFilm = async (req, res) => {
  try {
    console.log('➕ Création nouveau film...');
    const title = req.body.title;
    const director = req.body.director;
    const year = req.body.year;
    const genre = req.body.genre;
    
    // Vérifier que le titre existe
    if (!title) {
      return res.status(400).json({ 
        success: false,
        error: "Titre requis" 
      });
    }
    
    const result = await query(
      'INSERT INTO films (title, director, year, genre) VALUES ($1, $2, $3, $4) RETURNING *',
      [title, director, year, genre]
    );
    
    console.log('✅ Film créé:', result.rows[0].title);
    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.log('Erreur createFilm:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur création film" 
    });
  }
};

// Modifier un film existant
export const updateFilm = async (req, res) => {
  try {
    const filmId = req.params.id;
    const title = req.body.title;
    const director = req.body.director;
    const year = req.body.year;
    const genre = req.body.genre;
    
    const result = await query(
      'UPDATE films SET title = $1, director = $2, year = $3, genre = $4 WHERE id = $5 RETURNING *',
      [title, director, year, genre, filmId]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Film non trouvé" });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.log('Erreur updateFilm:', error);
    res.status(500).json({ error: "Erreur update film" });
  }
};

// Supprimer un film
export const deleteFilm = async (req, res) => {
  try {
    console.log('🗑️ Suppression film ID:', req.params.id);
    const filmId = req.params.id;
    
    const result = await query('DELETE FROM films WHERE id = $1 RETURNING *', [filmId]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ 
        success: false,
        error: "Film non trouvé" 
      });
    }

    console.log('✅ Film supprimé:', result.rows[0].title);
    res.json({
      success: true,
      message: "Film supprimé"
    });
  } catch (error) {
    console.log('Erreur deleteFilm:', error);
    res.status(500).json({ 
      success: false,
      error: "Erreur suppression film" 
    });
  }
};