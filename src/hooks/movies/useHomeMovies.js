import { useState, useEffect, useCallback, useRef } from "react";
import { tmdbService } from "../../services/tmdbService";

// ─── Constants: per-section TMDB loaders ──────────────────────────────────────

const LOADERS = {
  trending: () => tmdbService.getTrendingMovies(),
  topRated: () => tmdbService.getTopRatedMovies(),
  nowPlaying: () => tmdbService.getNowPlayingMovies(),
  action: () => tmdbService.getMoviesByGenre(28),
  sciFi: () => tmdbService.getMoviesByGenre(878),
  comedy: () => tmdbService.getMoviesByGenre(35),
  animation: () => tmdbService.getMoviesByGenre(16),
  crime: () => tmdbService.getMoviesByGenre(80),
  fantasy: () => tmdbService.getMoviesByGenre(14),
  drama: () => tmdbService.getMoviesByGenre(18),
  romance: () => tmdbService.getMoviesByGenre(10749),
  horror: () => tmdbService.getMoviesByGenre(27),
  mystery: () => tmdbService.getMoviesByGenre(9648),
  family: () => tmdbService.getMoviesByGenre(10751),
};

const INITIAL_SECTION_KEYS = new Set([
  "trending",
  "topRated",
  "nowPlaying",
  "action",
  "sciFi",
  "comedy",
]);

// ─── Helpers: empty section defaults ──────────────────────────────────────────

const initialSections = () =>
  Object.fromEntries(
    Object.keys(LOADERS).map((key) => [
      key,
      {
        movies: [],
        loading: INITIAL_SECTION_KEYS.has(key),
        error: false,
      },
    ]),
  );

// ─── useHomeMovies: home page section state ───────────────────────────────────

const useHomeMovies = () => {
  const [sections, setSections] = useState(initialSections);
  const mounted = useRef(false);
  const requests = useRef({});

  // ─── Actions: load one section on demand ──────────────────────────────────────

  const loadSection = useCallback(async (key) => {
    if (!LOADERS[key] || !mounted.current) return;
    const request = Symbol(key);
    requests.current[key] = request;
    const isCurrent = () =>
      mounted.current && requests.current[key] === request;
    setSections((current) => ({
      ...current,
      [key]: { ...current[key], loading: true, error: false },
    }));
    try {
      const data = await LOADERS[key]();
      const results = Array.isArray(data) ? data : data?.results || [];
      const movies = results.map(tmdbService.formatMovieData);
      if (isCurrent())
        setSections((current) => ({
          ...current,
          [key]: { movies, loading: false, error: false },
        }));
    } catch {
      if (isCurrent())
        setSections((current) => ({
          ...current,
          [key]: { ...current[key], loading: false, error: true },
        }));
    }
  }, []);

  const loadSections = useCallback(
    (keys) => Promise.all(keys.map((key) => loadSection(key))),
    [loadSection],
  );

  // ─── Effects: load all sections on mount ──────────────────────────────────────

  useEffect(() => {
    mounted.current = true;
    INITIAL_SECTION_KEYS.forEach((key) => {
      void loadSection(key);
    });
    return () => {
      mounted.current = false;
      requests.current = {};
    };
  }, [loadSection]);

  // ─── Return: sections & per-row retry ─────────────────────────────────────────

  return { sections, retrySection: loadSection, loadSections };
};

export default useHomeMovies;
