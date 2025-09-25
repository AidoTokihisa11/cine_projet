import { query } from './src/db.js';

async function testConnection() {
  try {
    console.log('🔍 Test de connexion à la base de données...');
    
    // Test simple
    const result = await query('SELECT COUNT(*) FROM films');
    console.log(`✅ Connexion OK - ${result.rows[0].count} films en base`);
    
    // Test des films
    const films = await query('SELECT * FROM films LIMIT 3');
    console.log('🎬 Films en base:');
    films.rows.forEach(film => {
      console.log(`  - ${film.title} (${film.year}) par ${film.director}`);
    });
    
    // Test des reviews
    const reviews = await query('SELECT COUNT(*) FROM reviews');
    console.log(`💬 ${reviews.rows[0].count} critiques en base`);
    
    console.log('🎉 Tous les tests de DB passent !');
  } catch (error) {
    console.error('❌ Erreur de connexion:', error.message);
  }
  
  process.exit(0);
}

testConnection();