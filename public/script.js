var currentFilmId = null;
var autoSyncInterval = null;

// Quand la page se charge, je lance tout
document.addEventListener('DOMContentLoaded', function() {
    chargerFilms();
    chargerStats();
    initBoutons();
    demarrerAutoSync(); // Je démarre la synchro automatique
});

// Je branche tous mes boutons
function initBoutons() {
    document.getElementById('addBtn').onclick = () => afficherFormulaire();
    document.getElementById('cancelBtn').onclick = () => masquerFormulaire();
    document.getElementById('filmForm').onsubmit = (e) => { e.preventDefault(); ajouterFilm(); };
    document.getElementById('reviewForm').onsubmit = (e) => { e.preventDefault(); ajouterAvis(); };
    document.getElementById('closeModal').onclick = () => fermerModal();
}

function afficherFormulaire() {
    document.getElementById('addForm').classList.remove('hidden');
    document.getElementById('addForm').classList.add('animate-slide-up');
}

function masquerFormulaire() {
    document.getElementById('addForm').classList.add('hidden');
    document.getElementById('filmForm').reset();
}

function afficherMessage(message, type = 'success') {
    var messageZone = document.getElementById('messageZone');
    var couleur = type === 'success' ? 'green' : 'red';
    var icone = type === 'success' ? 'check-circle' : 'exclamation-circle';
    
    messageZone.innerHTML = `
        <div class="glass rounded-xl p-4 border-l-4 border-${couleur}-500 mb-4 animate-fade-in">
            <div class="flex items-center">
                <i class="fas fa-${icone} text-${couleur}-500 mr-3"></i>
                <span class="text-${couleur}-700 font-medium">${message}</span>
            </div>
        </div>
    `;
    
    setTimeout(() => {
        messageZone.innerHTML = '';
    }, 3000);
}

// Fonction qui récupère tous mes films - anti-cache
function chargerFilms() {
    var timestamp = new Date().getTime();
    fetch('/api/films?t=' + timestamp)
        .then(r => r.json())
        .then(data => {
            var html = '';
            for (var i = 0; i < data.data.length; i++) {
                var film = data.data[i];
                html += creerCarteFilm(film);
            }
            document.getElementById('filmsList').innerHTML = html;
        })
        .catch(err => {
            afficherMessage('Erreur lors du chargement des films', 'error');
        });
}

// Je crée carte pour chaque film
function creerCarteFilm(film) {
    return `
        <div class="glass rounded-2xl p-6 border-l-4 border-blue-500 card-hover animate-fade-in">
            <div class="flex justify-between items-start mb-4">
                <h3 class="text-xl font-bold text-primary-900">${film.title}</h3>
                <span class="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                    ${film.genre || 'N/A'}
                </span>
            </div>
            
            <div class="space-y-2 mb-4 text-slate-600">
                <p class="flex items-center">
                    <i class="fas fa-user-tie mr-2 text-blue-500"></i>
                    <span class="font-medium">${film.director || 'Inconnu'}</span>
                </p>
                <p class="flex items-center">
                    <i class="fas fa-calendar mr-2 text-blue-500"></i>
                    <span class="font-medium">${film.year || 'N/A'}</span>
                </p>
            </div>
            
            ${film.synopsis ? `
                <p class="text-slate-600 text-sm mb-4 leading-relaxed">
                    ${film.synopsis.length > 80 ? film.synopsis.substring(0, 80) + '...' : film.synopsis}
                </p>
            ` : ''}
            
            <div class="flex space-x-3">
                <button onclick="ouvrirModalAvis(${film.id}, '${film.title}')" 
                        class="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white font-bold py-2 px-4 rounded-xl transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <i class="fas fa-star mr-2"></i>Noter
                </button>
                <button onclick="supprimerFilm(${film.id})" 
                        class="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-2 px-4 rounded-xl transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <i class="fas fa-trash mr-2"></i>
                </button>
            </div>
        </div>
    `;
}

// Je charge mes statistiques
function chargerStats() {
    console.log('🔄 Chargement des stats...');
    var timestamp = new Date().getTime(); // Anti-cache
    
    // Total des films
    fetch('/api/films?t=' + timestamp)
        .then(r => r.json())
        .then(data => {
            console.log('📊 Films trouvés:', data.data.length);
            document.getElementById('totalFilms').textContent = data.data.length;
        })
        .catch(err => {
            console.error('Erreur films:', err);
            document.getElementById('totalFilms').textContent = '?';
        });
    
    // Total des avis et moyenne
    fetch('/api/reviews?t=' + timestamp)
        .then(r => r.json())
        .then(data => {
            // L'API reviews renvoie directement un tableau
            var reviews = Array.isArray(data) ? data : [];
            console.log('⭐ Avis trouvés:', reviews.length, reviews);
            document.getElementById('totalReviews').textContent = reviews.length;
            
            if (reviews.length > 0) {
                var somme = 0;
                for (var i = 0; i < reviews.length; i++) {
                    somme += reviews[i].rating;
                    console.log('Note ' + (i+1) + ':', reviews[i].rating);
                }
                var moyenne = (somme / reviews.length).toFixed(1);
                document.getElementById('averageRating').textContent = moyenne;
                console.log('📈 Moyenne calculée:', moyenne, '(somme:', somme, '/ nombre:', reviews.length, ')');
            } else {
                // Si pas d'avis, je remets à 0.0
                document.getElementById('averageRating').textContent = '0.0';
                console.log('📈 Aucun avis, moyenne = 0.0');
            }
        })
        .catch(err => {
            console.error('Erreur avis:', err);
            document.getElementById('totalReviews').textContent = '?';
            document.getElementById('averageRating').textContent = '?';
        });
}

// Fonction pour ajouter un nouveau film
function ajouterFilm() {
    var donnees = {
        title: document.getElementById('titre').value,
        director: document.getElementById('realisateur').value,
        year: parseInt(document.getElementById('annee').value) || null,
        genre: document.getElementById('genre').value,
        synopsis: document.getElementById('synopsis').value
    };
    
    fetch('/api/films', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(donnees)
    })
    .then(r => r.json())
    .then(res => {
        if (res.success) {
            afficherMessage('Film ajouté avec succès ! 🎬');
            masquerFormulaire();
            
            // Synchro automatique avec animation
            setTimeout(() => {
                chargerFilms();
                chargerStats();
            }, 500);
        } else {
            afficherMessage('Erreur lors de l\'ajout du film', 'error');
        }
    })
    .catch(err => {
        afficherMessage('Erreur de connexion', 'error');
    });
}

function supprimerFilm(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce film ?')) {
        fetch('/api/films/' + id, {method: 'DELETE'})
            .then(r => r.json())
            .then(res => {
                if (res.success) {
                    afficherMessage('Film supprimé ! 🗑️');
                    
                    // Synchro automatique avec un petit délai pour l'animation
                    setTimeout(() => {
                        chargerFilms();
                        chargerStats();
                    }, 300);
                } else {
                    afficherMessage('Erreur lors de la suppression', 'error');
                }
            })
            .catch(err => {
                afficherMessage('Erreur de connexion', 'error');
            });
    }
}

function ouvrirModalAvis(filmId, filmTitle) {
    currentFilmId = filmId;
    document.getElementById('reviewFilmTitle').textContent = filmTitle;
    document.getElementById('reviewModal').classList.remove('hidden');
    document.getElementById('reviewModal').classList.add('flex');
    chargerAvisFilm(filmId);
}

function fermerModal() {
    document.getElementById('reviewModal').classList.add('hidden');
    document.getElementById('reviewModal').classList.remove('flex');
    document.getElementById('reviewForm').reset();
}

function chargerAvisFilm(filmId) {
    var timestamp = new Date().getTime();
    fetch('/api/reviews?t=' + timestamp)
        .then(r => r.json())
        .then(data => {
            // L'API reviews renvoie directement un tableau
            var reviews = Array.isArray(data) ? data : [];
            var avisFilm = reviews.filter(avis => avis.film_id == filmId);
            var html = '';
            
            if (avisFilm.length === 0) {
                html = `
                    <div class="glass rounded-xl p-6 text-center">
                        <i class="fas fa-comments text-slate-400 text-3xl mb-3"></i>
                        <p class="text-slate-600">Aucun avis pour l'instant. Soyez le premier à donner votre opinion !</p>
                    </div>
                `;
            } else {
                for (var i = 0; i < avisFilm.length; i++) {
                    var avis = avisFilm[i];
                    var etoiles = '⭐'.repeat(avis.rating);
                    html += `
                        <div class="glass rounded-xl p-4 border-l-4 border-yellow-400">
                            <div class="flex justify-between items-start mb-2">
                                <span class="font-bold text-primary-900">${avis.author || 'Anonyme'}</span>
                                <span class="text-lg">${etoiles}</span>
                            </div>
                            <p class="text-slate-600">${avis.comment || 'Pas de commentaire.'}</p>
                        </div>
                    `;
                }
            }
            document.getElementById('reviewsList').innerHTML = html;
        });
}

function ajouterAvis() {
    var rating = document.getElementById('rating').value;
    var comment = document.getElementById('comment').value;
    
    if (!rating || !comment) {
        afficherMessage('Veuillez remplir tous les champs !', 'error');
        return;
    }
    
    fetch('/api/reviews', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            film_id: currentFilmId,
            rating: parseInt(rating),
            author: 'Utilisateur',
            comment: comment
        })
    })
    .then(r => r.json())
    .then(res => {
        if (res.success) {
            afficherMessage('Avis ajouté avec succès ! ⭐');
            document.getElementById('reviewForm').reset();
            
            // Je ferme la modal automatiquement après 1 seconde
            setTimeout(() => {
                fermerModal();
            }, 1000);
            
            // Je recharge tout pour être synchronisé
            chargerFilms();
            chargerStats();
        } else {
            afficherMessage('Erreur lors de l\'ajout de l\'avis', 'error');
        }
    })
    .catch(err => {
        afficherMessage('Erreur de connexion', 'error');
    });
}

// Fonction de synchronisation automatique toutes les 15 secondes
function demarrerAutoSync() {
    autoSyncInterval = setInterval(() => {
        // Je change l'indicateur temporairement
        var status = document.getElementById('syncStatus');
        status.innerHTML = '🔄 Sync...';
        status.className = 'text-blue-500 animate-spin';
        
        chargerStats(); // Je recharge les stats silencieusement
        
        // Je remets l'indicateur normal après 1 seconde
        setTimeout(() => {
            status.innerHTML = '● Auto-sync';
            status.className = 'text-green-500 animate-pulse';
        }, 1000);
    }, 15000); // Toutes les 15 secondes
}

// Si on quitte la page, j'arrête la synchro
window.addEventListener('beforeunload', function() {
    if (autoSyncInterval) {
        clearInterval(autoSyncInterval);
    }
});

// Fonction pour forcer une synchro complète
function syncComplete() {
    var status = document.getElementById('syncStatus');
    status.innerHTML = '🔄 Sync...';
    status.className = 'text-blue-500 animate-spin';
    
    chargerFilms();
    chargerStats();
    afficherMessage('Interface synchronisée ! 🔄', 'success');
    
    setTimeout(() => {
        status.innerHTML = '● Auto-sync';
        status.className = 'text-green-500 animate-pulse';
    }, 1500);
}