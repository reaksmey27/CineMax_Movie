import { useEffect, useState } from "react";
import { useLanguage } from "../../../../context/LanguageContext";
import { tmdbService } from "../../../../services/tmdbService";
import MovieSlider from "./MovieSlider";
import MovieSliderSkeleton from "../../../../components/ui/loading/MovieSliderSkeleton";

const STUDIOS = [
  { id: 2, name: "Disney", accent: "from-sky-500/20 to-blue-500/5" },
  { id: 420, name: "Marvel Studios", accent: "from-red-500/20 to-rose-500/5" },
  { id: 3, name: "Pixar", accent: "from-cyan-500/20 to-teal-500/5" },
  { id: 9993, name: "DC", accent: "from-blue-500/20 to-indigo-500/5" },
  { id: 174, name: "Warner Bros.", accent: "from-amber-500/20 to-yellow-500/5" },
  { id: 33, name: "Universal", accent: "from-violet-500/20 to-purple-500/5" },
  { id: 34, name: "Sony Pictures", accent: "from-orange-500/20 to-red-500/5" },
  { id: 521, name: "DreamWorks Animation", accent: "from-emerald-500/20 to-green-500/5" },
  { id: 25, name: "20th Century Fox", accent: "from-fuchsia-500/20 to-pink-500/5" },
];

const StudioPicker = () => {
  const { t } = useLanguage();
  const [selectedStudio, setSelectedStudio] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [retryVersion, setRetryVersion] = useState(0);

  useEffect(() => {
    if (!selectedStudio) {
      setMovies([]);
      setLoading(false);
      setError(false);
      return undefined;
    }

    let active = true;
    setLoading(true);
    setError(false);

    tmdbService
      .getMoviesByCompany(selectedStudio.id)
      .then((data) => {
        if (active) {
          setMovies((data?.results || []).map(tmdbService.formatMovieData));
        }
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedStudio, retryVersion]);

  const selectStudio = (studio) => {
    setSelectedStudio((current) =>
      current?.id === studio.id ? null : studio,
    );
  };

  return (
    <section
      aria-labelledby="studio-picker-title"
      className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-24 xl:px-40"
    >
      <div className="mb-4 sm:mb-6">
        <h2
          id="studio-picker-title"
          className="page-heading page-heading--violet"
        >
          {t("Studios & Companies")}
        </h2>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          {t("Choose a studio to explore its movies.")}
        </p>
      </div>

      <div
        role="group"
        aria-label={t("Studios & Companies")}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3"
      >
        {STUDIOS.map((studio) => {
          const selected = selectedStudio?.id === studio.id;

          return (
            <button
              key={studio.id}
              type="button"
              aria-pressed={selected}
              onClick={() => selectStudio(studio)}
              className={`min-h-16 min-w-36 snap-start rounded-xl border px-4 py-3 text-left font-bold text-[var(--color-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 sm:min-w-44 ${
                selected
                  ? "border-purple-500 bg-purple-600/20"
                  : `border-[var(--color-border)] bg-gradient-to-br ${studio.accent} hover:border-purple-500/60`
              }`}
            >
              {studio.name}
            </button>
          );
        })}
      </div>

      {selectedStudio &&
        (loading ? (
          <div className="mt-4" aria-busy="true">
            <MovieSliderSkeleton />
          </div>
        ) : error ? (
          <div
            role="alert"
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-5"
          >
            <p className="text-sm text-[var(--color-text-muted)]">
              {t("These movies could not load. You can keep browsing or try again.")}
            </p>
            <button
              type="button"
              onClick={() => setRetryVersion((version) => version + 1)}
              className="min-h-11 rounded-xl bg-purple-600 px-5 py-2 font-semibold text-white hover:bg-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
            >
              {t("Try again")}
            </button>
          </div>
        ) : movies.length ? (
          <div className="mt-4">
            <MovieSlider title={`${selectedStudio.name} movies`} movies={movies} />
          </div>
        ) : (
          <p role="status" className="mt-4 text-sm text-[var(--color-text-muted)]">
            {t("No Movies Found")}
          </p>
        ))}
    </section>
  );
};

export default StudioPicker;
