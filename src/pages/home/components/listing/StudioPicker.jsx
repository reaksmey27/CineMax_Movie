import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../../../context/LanguageContext";
import { IMAGE_BASE_URL } from "../../../../services/tmdb/tmdbConfig";
import { tmdbService } from "../../../../services/tmdbService";
import MovieSlider from "./MovieSlider";
import MovieSliderSkeleton from "../../../../components/ui/loading/MovieSliderSkeleton";

const STUDIOS = [
  { id: 2, name: "Disney", accent: "from-sky-500/20 to-blue-500/5" },
  { id: 420, name: "Marvel Studios", accent: "from-red-500/20 to-rose-500/5" },
  { id: 3, name: "Pixar", accent: "from-cyan-500/20 to-teal-500/5" },
  { id: 9993, name: "DC", accent: "from-blue-500/20 to-indigo-500/5" },
  {
    id: 174,
    name: "Warner Bros.",
    accent: "from-amber-500/20 to-yellow-500/5",
  },
  { id: 33, name: "Universal", accent: "from-violet-500/20 to-purple-500/5" },
  { id: 213, name: "Netflix", accent: "from-red-500/20 to-rose-500/5" },
  { id: 34, name: "Sony Pictures", accent: "from-orange-500/20 to-red-500/5" },
  {
    id: 521,
    name: "DreamWorks Animation",
    accent: "from-emerald-500/20 to-green-500/5",
  },
  {
    id: 25,
    name: "20th Century Fox",
    accent: "from-fuchsia-500/20 to-pink-500/5",
  },
];

const COMPANY_GENRES = [
  { key: "action", name: "Action", id: 28 },
  { key: "animation", name: "Animation", id: 16 },
  { key: "comedy", name: "Comedy", id: 35 },
  { key: "family", name: "Family", id: 10751 },
  { key: "drama", name: "Drama", id: 18 },
  { key: "fantasy", name: "Fantasy", id: 14 },
];

const createStudioRows = (companyId) =>
  [
    {
      key: "popular",
      filters: { sortBy: "popularity.desc" },
    },
    {
      key: "top-rated",
      filters: { sortBy: "vote_average.desc", minVoteCount: 100 },
    },
    ...COMPANY_GENRES.map((genre) => ({
      key: genre.key,
      genreName: genre.name,
      filters: { genreId: genre.id, sortBy: "popularity.desc" },
    })),
  ].map((row) => ({ ...row, companyId }));

const StudioPicker = ({ selectedStudioId, onSelectStudio }) => {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const selectedStudio =
    STUDIOS.find(({ id }) => id === selectedStudioId) || null;
  const [shouldLoadLogos, setShouldLoadLogos] = useState(false);
  const [studioDetails, setStudioDetails] = useState({});
  const [failedLogos, setFailedLogos] = useState(() => new Set());
  const [studioRows, setStudioRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [retryVersion, setRetryVersion] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      setShouldLoadLogos(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadLogos(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoadLogos) return undefined;

    let active = true;
    Promise.all(
      STUDIOS.map(async (studio) => {
        try {
          const details = await tmdbService.getCompanyDetails(studio.id);
          return [studio.id, details];
        } catch {
          return [studio.id, null];
        }
      }),
    ).then((entries) => {
      if (active) setStudioDetails(Object.fromEntries(entries));
    });

    return () => {
      active = false;
    };
  }, [shouldLoadLogos]);

  useEffect(() => {
    if (!selectedStudio) {
      setStudioRows([]);
      setLoading(false);
      setError(false);
      return undefined;
    }

    let active = true;
    const definitions = createStudioRows(selectedStudio.id);
    setStudioRows([]);
    setLoading(true);
    setError(false);

    Promise.all(
      definitions.map(async (row) => {
        try {
          const data = await tmdbService.discoverMovies(1, row);
          return {
            ...row,
            movies: (data?.results || []).map(tmdbService.formatMovieData),
            error: false,
          };
        } catch {
          return { ...row, movies: [], error: true };
        }
      }),
    ).then((rows) => {
      if (active) {
        setStudioRows(rows);
        setError(rows.some((row) => row.error));
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [selectedStudio, retryVersion]);

  const getRowTitle = (row) => {
    const name = studioDetails[selectedStudio.id]?.name || selectedStudio.name;
    if (row.key === "popular") return `${name} · ${t("Popularity")}`;
    if (row.key === "top-rated") return `${t("Top Rated")} · ${name}`;
    return `${name} · ${t(row.genreName)}`;
  };

  const visibleRows = studioRows.filter((row) => row.movies.length > 0);

  return (
    <section
      ref={sectionRef}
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
          const details = studioDetails[studio.id];
          const logoUrl = details?.logo_path
            ? `${IMAGE_BASE_URL}/w300${details.logo_path}`
            : "";
          const showLogo = logoUrl && !failedLogos.has(studio.id);
          const name = details?.name || studio.name;

          return (
            <button
              key={studio.id}
              type="button"
              aria-label={`${name} movies`}
              aria-pressed={selected}
              onClick={() => onSelectStudio(selected ? null : studio.id)}
              className={`flex h-28 w-40 shrink-0 snap-start flex-col items-center justify-between rounded-xl border p-2 text-center font-bold text-[var(--color-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 sm:w-44 ${
                selected
                  ? "border-purple-500 bg-purple-600/20"
                  : `border-[var(--color-border)] bg-gradient-to-br ${studio.accent} hover:border-purple-500/60`
              }`}
            >
              <span className="flex h-[4.25rem] w-full items-center justify-center rounded-lg bg-white px-3 py-2">
                {showLogo ? (
                  <img
                    src={logoUrl}
                    alt={`${name} logo`}
                    loading="lazy"
                    decoding="async"
                    className="max-h-12 max-w-full object-contain"
                    onError={() =>
                      setFailedLogos((current) =>
                        new Set(current).add(studio.id),
                      )
                    }
                  />
                ) : (
                  <span className="text-sm font-black text-slate-900">
                    {name}
                  </span>
                )}
              </span>
              <span className="w-full truncate text-xs font-semibold">
                {name}
              </span>
            </button>
          );
        })}
      </div>

      {selectedStudio && loading && (
        <div className="mt-4" aria-busy="true">
          <MovieSliderSkeleton />
        </div>
      )}

      {selectedStudio && !loading && error && (
        <div
          role="alert"
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-5"
        >
          <p className="text-sm text-[var(--color-text-muted)]">
            {t(
              "These movies could not load. You can keep browsing or try again.",
            )}
          </p>
          <button
            type="button"
            onClick={() => setRetryVersion((version) => version + 1)}
            className="min-h-11 rounded-xl bg-purple-600 px-5 py-2 font-semibold text-white hover:bg-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
          >
            {t("Try again")}
          </button>
        </div>
      )}

      {selectedStudio && !loading && visibleRows.length > 0 && (
        <div className="mt-4 space-y-8 sm:space-y-12">
          {visibleRows.map((row) => (
            <MovieSlider
              key={`${selectedStudio.id}-${row.key}`}
              title={getRowTitle(row)}
              movies={row.movies}
            />
          ))}
        </div>
      )}

      {selectedStudio && !loading && !error && visibleRows.length === 0 && (
        <p
          role="status"
          className="mt-4 text-sm text-[var(--color-text-muted)]"
        >
          {t("No Movies Found")}
        </p>
      )}
    </section>
  );
};

export default StudioPicker;
