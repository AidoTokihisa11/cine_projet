export function listReviewsByFilmId(filmId) {
  // Pour l'instant on fait simple, tout est dans le controller
  console.log('Service listReviewsByFilmId appelé avec filmId:', filmId);
}

export function listAllReviews() {
  // Service prêt pour plus tard si besoin
  console.log('Service listAllReviews appelé');
}

export function createReview(filmId, data) {
  // Ici on pourrait mettre la logique métier des avis
  console.log('Service createReview appelé avec filmId:', filmId, 'data:', data);
}

export function deleteReview(id) {
  // Service de suppression d'avis
  console.log('Service deleteReview appelé avec id:', id);
}
