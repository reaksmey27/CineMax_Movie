import { useCallback } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { DEFAULT_DISCOVER_SORT } from "../../config/movieFilters";
import { SEO_GENRE_BY_ID, SEO_GENRE_BY_SLUG } from "../../config/seoGenres";

import { parseMovieSearchParams } from "./movieSearchParams";
import useMovieGenres from "./useMovieGenres";
import useMovieResults from "./useMovieResults";

const useMovies = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const genreSlug = pathname.match(/^\/genre\/([^/]+)\/?$/)?.[1];
  const routeGenre = SEO_GENRE_BY_SLUG.get(genreSlug);

  // ─── URL State: parse filters from query string ───────────────────────────────

  const parsedFilters = parseMovieSearchParams(searchParams);
  const filters = {
    ...parsedFilters,
    selectedGenre: parsedFilters.selectedGenre ?? routeGenre?.id ?? null,
    collectionTitle: routeGenre?.name || parsedFilters.collectionTitle,
    hasActiveFilters: parsedFilters.hasActiveFilters || Boolean(routeGenre),
  };
  const {
    page,
    selectedGenre,
    collectionTitle,
    searchQuery,
    releaseYear,
    minRating,
    country,
    runtime,
    sortBy,
    hasActiveFilters,
  } = filters;
  const { genres, genresLoading, genresError, retryGenres } = useMovieGenres();
  const { movies, loading, totalPages, error, setError, retry } =
    useMovieResults(filters);

  // ─── URL Helpers: write filter updates ────────────────────────────────────────

  const updateParams = useCallback(
    (updates) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (Object.keys(updates).some((key) => key !== "page"))
            next.delete("collection");
          Object.entries(updates).forEach(([key, value]) => {
            if (value === null || value === "" || value === undefined) {
              next.delete(key);
            } else {
              next.set(key, String(value));
            }
          });
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  // ─── Actions: search, filter & pagination handlers ────────────────────────────

  const handleGenreChange = useCallback(
    (genreId) => {
      if (routeGenre) {
        if (genreId === null) {
          navigate("/movies");
          setError(null);
          return;
        }
        const nextGenre = SEO_GENRE_BY_ID.get(Number(genreId));
        navigate(
          nextGenre ? `/genre/${nextGenre.slug}` : `/movies?genre=${genreId}`,
        );
        setError(null);
        return;
      }
      updateParams({ genre: genreId, page: 1 });
      setError(null);
    },
    [navigate, routeGenre, setError, updateParams],
  );

  const handleSearch = useCallback(
    (value) => {
      updateParams({ q: value, page: 1 });
      setError(null);
    },
    [setError, updateParams],
  );

  const clearSearch = useCallback(() => {
    updateParams({ q: null, page: 1 });
    setError(null);
  }, [setError, updateParams]);

  const handleYearChange = useCallback(
    (value) => {
      updateParams({ year: value || null, page: 1 });
      setError(null);
    },
    [setError, updateParams],
  );

  const handleRatingChange = useCallback(
    (value) => {
      updateParams({ rating: value || null, page: 1 });
      setError(null);
    },
    [setError, updateParams],
  );

  const handleCountryChange = useCallback(
    (value) => {
      updateParams({ country: value || null, page: 1 });
      setError(null);
    },
    [setError, updateParams],
  );

  const handleRuntimeChange = useCallback(
    (value) => {
      updateParams({ runtime: value || null, page: 1 });
      setError(null);
    },
    [setError, updateParams],
  );

  const handleSortChange = useCallback(
    (value) => {
      updateParams({
        sort: value === DEFAULT_DISCOVER_SORT ? null : value,
        page: 1,
      });
      setError(null);
    },
    [setError, updateParams],
  );

  const clearFilters = useCallback(() => {
    if (routeGenre) {
      navigate(`/genre/${routeGenre.slug}`);
      setError(null);
      return;
    }
    updateParams({
      genre: null,
      year: null,
      rating: null,
      country: null,
      runtime: null,
      sort: null,
      page: 1,
    });
    setError(null);
  }, [navigate, routeGenre, setError, updateParams]);

  const handlePageChange = useCallback(
    (newPage) => {
      if (newPage >= 1 && newPage <= totalPages) {
        updateParams({ page: newPage });
      }
    },
    [totalPages, updateParams],
  );

  return {
    retry,
    collectionTitle,
    movies,
    genres,
    genresLoading,
    genresError,
    selectedGenre,
    searchQuery,
    releaseYear,
    minRating,
    country,
    runtime,
    sortBy,
    hasActiveFilters,
    loading,
    page,
    totalPages,
    error,
    handleGenreChange,
    handleSearch,
    clearSearch,
    handleYearChange,
    handleRatingChange,
    handleCountryChange,
    handleRuntimeChange,
    handleSortChange,
    clearFilters,
    handlePageChange,
    retryGenres,
  };
};

export default useMovies;
