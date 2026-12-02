export const SEO_GENRES = [
  { slug: "action", name: "Action", id: 28 },
  { slug: "sci-fi", name: "Sci-Fi", id: 878 },
  { slug: "comedy", name: "Comedy", id: 35 },
  { slug: "animation", name: "Animation", id: 16 },
  { slug: "crime", name: "Crime", id: 80 },
  { slug: "fantasy", name: "Fantasy", id: 14 },
  { slug: "drama", name: "Drama", id: 18 },
  { slug: "romance", name: "Romance", id: 10749 },
  { slug: "horror", name: "Horror", id: 27 },
  { slug: "mystery", name: "Mystery", id: 9648 },
  { slug: "family", name: "Family", id: 10751 },
];

export const SEO_GENRE_BY_SLUG = new Map(
  SEO_GENRES.map((genre) => [genre.slug, genre]),
);

export const SEO_GENRE_BY_ID = new Map(
  SEO_GENRES.map((genre) => [genre.id, genre]),
);
