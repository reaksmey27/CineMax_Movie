import { memo, useState } from "react";
import HeroSection from "./components/hero/HeroSection";
import HeroSkeleton from "./components/hero/HeroSkeleton";
import MovieSlider from "./components/listing/MovieSlider";
import MovieSliderSkeleton from "../../components/ui/loading/MovieSliderSkeleton";
import StudioPicker from "./components/listing/StudioPicker";
import { useLanguage } from "../../context/LanguageContext";
import useHomeMovies from "../../hooks/movies/useHomeMovies";

const ROWS = [
  ["topRated", "Top Rated", "/movies?collection=top-rated"],
  ["nowPlaying", "Now Playing", "/movies?collection=now-playing"],
  ["trending", "Trending", "/trending"],
  ["action", "Action", "/genre/action"],
  ["sciFi", "Sci-Fi", "/genre/sci-fi"],
  ["comedy", "Comedy", "/genre/comedy"],
  ["animation", "Animation", "/genre/animation"],
  ["crime", "Crime", "/genre/crime"],
  ["fantasy", "Fantasy", "/genre/fantasy"],
  ["drama", "Drama", "/genre/drama"],
  ["romance", "Romance", "/genre/romance"],
  ["horror", "Horror", "/genre/horror"],
  ["mystery", "Mystery", "/genre/mystery"],
  ["family", "Family", "/genre/family"],
];

// ─── Sub-components: section error fallback ───────────────────────────────────

const SectionError = ({ title, onRetry }) => {
  const { t } = useLanguage();

  return (
    <section className="mx-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6 sm:mx-6 lg:mx-24">
      <h2 className="page-heading page-heading--violet">{title}</h2>
      <p role="status" className="mt-2 text-sm text-[var(--color-text-muted)]">
        {t("These movies could not load. You can keep browsing or try again.")}
      </p>
      <button
        type="button"
        onClick={onRetry}
        aria-label={t("Retry {title}", { title })}
        className="mt-4 min-h-11 rounded-xl bg-purple-600 px-5 py-2 font-semibold text-white hover:bg-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
      >
        {t("Try again")}
      </button>
    </section>
  );
};

// ─── HomePage: home feed of movie rows ────────────────────────────────────────

const HomePage = () => {
  const { t } = useLanguage();
  const { sections, retrySection, loadSections } = useHomeMovies();
  const trending = sections.trending;
  const [showAllGenres, setShowAllGenres] = useState(false);
  const [selectedStudioId, setSelectedStudioId] = useState(null);

  const toggleGenreRows = () => {
    if (!showAllGenres) {
      void loadSections(ROWS.slice(6).map(([key]) => key));
    }
    setShowAllGenres((current) => !current);
  };

  // ─── Render: hero, rows & error states ────────────────────────────────────────

  return (
    <main id="home" className="min-h-screen bg-slate-950">
      <h1 className="sr-only">
        {t("CineMax - discover movies, trailers, and your next favorite")}
      </h1>
      {trending.loading ? (
        <div
          aria-busy="true"
          aria-label={t("Loading {title}", { title: t("Featured movies") })}
        >
          <HeroSkeleton />
        </div>
      ) : trending.error ? (
        <div className="pb-6 pt-28 sm:pt-40">
          <SectionError
            title={t("Featured movies")}
            onRetry={() => retrySection("trending")}
          />
        </div>
      ) : trending.movies.length ? (
        <HeroSection trendingMovies={trending.movies} />
      ) : (
        <div className="px-4 pb-6 pt-28 text-[var(--color-text-muted)] sm:px-6 sm:pt-40">
          {t(
            "No featured movies are available right now. Explore the collections below.",
          )}
        </div>
      )}

      <div className="mt-8 sm:mt-12">
        <StudioPicker
          selectedStudioId={selectedStudioId}
          onSelectStudio={setSelectedStudioId}
        />
      </div>

      {!selectedStudioId && (
        <div className="relative z-30 mt-8 space-y-10 pb-14 sm:mt-16 sm:space-y-14 sm:pb-20">
          {(showAllGenres ? ROWS : ROWS.slice(0, 6)).map(
            ([key, title, viewAllTo]) => {
              const section = sections[key];
              if (section.loading)
                return (
                  <div
                    key={key}
                    aria-busy="true"
                    aria-label={t("Loading {title}", { title: t(title) })}
                  >
                    <MovieSliderSkeleton />
                  </div>
                );
              if (section.error)
                return (
                  <SectionError
                    key={key}
                    title={t(title)}
                    onRetry={() => retrySection(key)}
                  />
                );
              if (!section.movies.length) return null;
              return (
                <MovieSlider
                  key={key}
                  title={t(title)}
                  movies={section.movies}
                  viewAllTo={viewAllTo}
                />
              );
            },
          )}
          <div className="flex justify-center px-4">
            <button
              type="button"
              aria-expanded={showAllGenres}
              onClick={toggleGenreRows}
              className="min-h-11 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-1)] px-6 py-3 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface-2)] focus-visible:outline-2 focus-visible:outline-purple-500"
            >
              {showAllGenres
                ? t("Show fewer genres")
                : t("Explore more genres")}
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default memo(HomePage);
