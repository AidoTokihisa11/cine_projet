// Doc Swagger simple pour les débutants
export const openApiSpec = {
  openapi: "3.0.0",
  info: {
    title: "🎬 Ciné API",
    version: "1.0.0",
    description: "API simple pour gérer des films et leurs avis",
  },
  servers: [
    {
      url: "http://localhost:3001",
      description: "Mon serveur local",
    },
  ],
  paths: {
    // Vérifier que le serveur marche
    "/health": {
      get: {
        tags: ["🏥 Health"],
        summary: "Vérifier que le serveur marche",
        responses: {
          200: {
            description: "Tout va bien !",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" }
                  }
                }
              }
            }
          }
        }
      }
    },

    // Récupérer tous les films
    "/api/films": {
      get: {
        tags: ["🎬 Films"],
        summary: "Récupérer tous les films",
        responses: {
          200: {
            description: "La liste de tous les films",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: { type: "integer", example: 1 },
                          title: { type: "string", example: "Inception" },
                          director: { type: "string", example: "Christopher Nolan" },
                          year: { type: "integer", example: 2010 },
                          genre: { type: "string", example: "Sci-Fi" }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },

      // Ajouter un nouveau film
      post: {
        tags: ["🎬 Films"],
        summary: "Ajouter un nouveau film",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  title: { type: "string", example: "Matrix" },
                  director: { type: "string", example: "Wachowski" },
                  year: { type: "integer", example: 1999 },
                  genre: { type: "string", example: "Action" }
                }
              }
            }
          }
        },
        responses: {
          201: {
            description: "Film créé avec succès !",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "object",
                      properties: {
                        id: { type: "integer", example: 5 },
                        title: { type: "string", example: "Matrix" },
                        director: { type: "string", example: "Wachowski" },
                        year: { type: "integer", example: 1999 },
                        genre: { type: "string", example: "Action" }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },

    // Supprimer un film
    "/api/films/{id}": {
      delete: {
        tags: ["🎬 Films"],
        summary: "Supprimer un film",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer", example: 1 },
            description: "ID du film à supprimer"
          }
        ],
        responses: {
          200: {
            description: "Film supprimé !",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    message: { type: "string", example: "Film supprimé" }
                  }
                }
              }
            }
          }
        }
      }
    },

    // Ajouter un avis sur un film
    "/api/reviews": {
      post: {
        tags: ["⭐ Avis"],
        summary: "Donner son avis sur un film",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  film_id: { type: "integer", example: 1 },
                  author: { type: "string", example: "Jean" },
                  rating: { type: "integer", example: 4 },
                  comment: { type: "string", example: "Super film !" }
                }
              }
            }
          }
        },
        responses: {
          201: {
            description: "Avis ajouté !",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "object",
                      properties: {
                        id: { type: "integer", example: 1 },
                        film_id: { type: "integer", example: 1 },
                        author: { type: "string", example: "Jean" },
                        rating: { type: "integer", example: 4 },
                        comment: { type: "string", example: "Super film !" }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};