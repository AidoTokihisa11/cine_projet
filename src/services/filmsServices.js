export function listFilms() {
  // Service pour récupérer tous les films
  console.log('Service listFilms appelé');
}

export function getFilmById(id) {
  // Service pour un film spécifique
  console.log('Service getFilmById appelé avec id:', id);
}

export function createFilm(data) {
  // Service pour créer un nouveau film
  console.log('Service createFilm appelé avec data:', data);
}

export function updateFilm(id, data) {
  // Service pour modifier un film existant
  console.log('Service updateFilm appelé avec id:', id, 'data:', data);
}

export function deleteFilm(id) {
  // Service pour supprimer un film
  console.log('Service deleteFilm appelé avec id:', id);
}
