# 🎬 Fonctionnement du projet - Guide Prof

## 🚀 Comment démarrer

1. **Installer les dépendances :**
```bash
npm install
```

2. **Démarrer le serveur :**
```bash
npm run dev
```

3. **Le serveur démarre sur le port 3001** (si 3000 occupé)

---

## 🌐 URLs importantes

### 🏠 **Interface utilisateur**
- **http://localhost:3001/** - Interface Bootstrap pour gérer les films et avis

### 📚 **Documentation API**  
- **http://localhost:3001/api-docs** - Documentation Swagger interactive

### 🏥 **Health Check**
- **http://localhost:3001/health** - Vérifier que le serveur fonctionne

---

## 🎯 Fonctionnalités disponibles

### Dans l'interface web :
- ✅ **Voir tous les films** (avec compteur)
- ✅ **Ajouter un film** (titre, réalisateur, année, genre)
- ✅ **Supprimer un film** 
- ✅ **Noter un film** (de 0 à 5 étoiles)
- ✅ **Interface moderne** avec Bootstrap 5

### Via l'API :
- `GET /api/films` - Récupérer tous les films
- `POST /api/films` - Ajouter un film
- `DELETE /api/films/:id` - Supprimer un film
- `POST /api/reviews` - Ajouter un avis

---

## 🧪 Tests

**Lancer les tests :**
```bash
npm test
```

**Résultat attendu :** ✅ 6 tests passent

---

## 📁 Architecture

```
src/
├── controllers/     # Logique simple avec variables explicites
├── services/        # Services basiques (prêts pour évolution)
├── routes/          # Routes Express simples
├── middleware/      # Gestion d'erreurs
└── swagger.js       # Doc API simplifiée

public/
├── index.html       # Interface Bootstrap
└── script.js        # JavaScript ultra-simple (130 lignes)
```

---

## 💡 Points d'attention

- **Base de données :** PostgreSQL sur Neon (config dans .env)
- **Style de code :** Le plus simple possible
- **Interface :** Bootstrap 5 avec design moderne bleu/blanc
- **API :** Format de réponse cohérent `{success: true/false, data: ...}`

---

## 🎯 Conformité README original

✅ **Tous les endpoints REST** implémentés  
✅ **Services créés** pour les controllers  
✅ **Documentation Swagger** complète et fonctionnelle  
✅ **Tests unitaires** (6/6 passent)  
✅ **Gestion d'erreurs** et codes HTTP  
✅ **Organisation du code** respectée  

**Tout fonctionne ! 🚀**