import { pool, query } from './src/db.js';
import fs from 'fs';

async function initDatabase() {
  try {
    console.log('🔧 Initialisation de la base de données...');
    
    // Lire et exécuter le schéma
    const schema = fs.readFileSync('./sql/schema.sql', 'utf8');
    await query(schema);
    console.log('✅ Schéma créé avec succès');
    
    // Lire et exécuter les données de test
    const seed = fs.readFileSync('./sql/seed.sql', 'utf8');
    await query(seed);
    console.log('✅ Données de test ajoutées');
    
    console.log('🎉 Base de données initialisée !');
  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error.message);
  } finally {
    await pool.end();
  }
}

initDatabase();