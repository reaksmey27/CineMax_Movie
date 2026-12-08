import { memo, useState } from "react";
import { isUpcomingRelease } from "../../../../services/tmdb/upcomingMovies";
import { Link } from "react-router-dom";
import {
  ChevronLeftIcon,
  CalendarIcon,
  ChevronRightIcon,
  HeartIcon,
  PlayCircleIcon,
  PlayIcon,
  StarIcon,
} from "@heroicons/react/24/solid";
import {
  ArrowPathIcon,
  HeartIcon as HeartOutline,
} from "@heroicons/react/24/outline";

import TrailerModal from "../../../movies/components/trailers/TrailerModal";
import SiteVisitCount from "../../../../components/layout/footer/SiteVisitCount";
import RecentVisitors from "../../../../components/layout/footer/RecentVisitors";

import { useFavorites } from "../../../../context/FavoritesContext";
import { useLanguage } from "../../../../context/LanguageContext";
import { useHeroCarousel } from "../../hooks/useHeroCarousel";

// ─── Constants: hero rotation timings ─────────────────────────────────────────

const FEATURED_COUNT = 4;

// ─── Sub-components: hero arrow buttons ───────────────────────────────────────

const NavButton = ({ onClick, children, label }) => (
  <button
    onClick={onClick}
    aria-label={label}
    className="hero-nav-button p-3 sm:p-4 rounded-full bg-black/20 border border-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all active:scale-90"
  >
    {children}
  </button>
);

// ─── HeroSection: featured movie carousel ─────────────────────────────────────

const HeroSection = ({ trendingMovies = [] }) => {
  const { t } = useLanguage();
  const featured = trendingMovies.slice(0, FEATURED_COUNT);
  const { toggleFavorite, isFavorite, isSavingFavorite } = useFavorites();

  const [showTrailer, setShowTrailer] = useState(false);

  const {
    currentIndex,
    fade,
    setPaused,
    stopRotation,
    handleNext,
    handlePrev,
    goTo,
  } = useHeroCarousel({
    slideCount: featured.length,
    isEnabled: !showTrailer,
  });

  if (featured.length === 0) return null;

  const movie = featured[currentIndex % featured.length];
  const upcoming = isUpcomingRelease(movie.release_date);
  const ActionIcon = upcoming ? CalendarIcon : PlayCircleIcon;
  const isFav = isFavorite(movie.id);
  const favoritePending = isSavingFavorite(movie.id);

  // ─── Render: slides, actions & trailer ────────────────────────────────────────

  return (
    <section
      aria-label={t("Featured movies")}
      aria-roledescription="carousel"
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) stopRotation();
        else setPaused(false);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setPaused(false);
      }}
      className="hero-carousel relative flex min-h-svh w-full items-end overflow-hidden bg-black pb-24 pt-28 sm:items-center sm:pb-28 sm:pt-36"
    >
      {/* ── Background ── */}
      <div
        className={`absolute inset-0 z-0 transition-opacity duration-1000 ${fade ? "opacity-60" : "opacity-0"}`}
      >
        <img
          src={movie.backdropImage || movie.image}
          alt=""
          className="w-full h-full object-cover sm:object-center"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/20 to-transparent" />
      </div>

      {/* ── Content ── */}
      <div
        className={`relative z-10 mx-auto w-full max-w-[1600px] px-4 pb-10 transition-all duration-700 ease-out transform sm:px-6 sm:pb-0 lg:px-24 xl:px-40 ${fade ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
      >
        <div className="max-w-3xl xl:max-w-2xl 2xl:max-w-3xl">
          {/* Movie metadata */}
          <div className="mb-4 flex flex-wrap items-center gap-2 sm:mb-5 sm:gap-3">
            <span className="rounded-full border border-purple-300/30 bg-purple-600/90 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-purple-950/30 sm:text-xs">
              {t("Featured")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-xs font-bold text-white backdrop-blur-md sm:text-sm">
              <StarIcon className="h-3.5 w-3.5 text-amber-300 sm:h-4 sm:w-4" />
              {movie.rating}
            </span>
            <div className="flex flex-wrap gap-2">
              {movie.genres.slice(0, 2).map((genre) => (
                <span
                  key={genre}
                  className="hero-genre-chip rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur-md sm:text-sm"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>

          <h2 className="hero-title mb-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:mb-5 sm:text-5xl lg:text-6xl">
            {movie.title}
            {movie.subtitle && (
              <span className="mt-2 block text-lg font-semibold leading-tight tracking-normal text-white/75 sm:mt-3 sm:text-2xl lg:text-3xl">
                {movie.subtitle}
              </span>
            )}
          </h2>

          <p className="mb-7 max-w-2xl text-sm font-medium leading-relaxed text-white/80 line-clamp-3 sm:mb-9 sm:text-lg lg:text-xl">
            {movie.description}
          </p>

          {/* Actions */}
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              to={`/movie/${movie.id}`}
              className="group flex min-h-14 items-center justify-center gap-4 rounded-2xl bg-purple-600 px-6 py-4 text-sm font-semibold text-white shadow-xl shadow-purple-600/20 transition-all hover:bg-purple-500 active:scale-95 sm:px-10 sm:py-5"
            >
              <ActionIcon className="h-5 w-5 sm:h-6 sm:w-6 transition-transform group-hover:scale-110" />
              <span>{upcoming ? t("Upcoming") : t("Watch now")}</span>
            </Link>

            <div className="flex w-full flex-wrap items-stretch gap-3 sm:w-auto sm:flex-wrap sm:items-center sm:gap-4 lg:flex-nowrap">
              {movie.trailerKey && (
                <button
                  onClick={() => setShowTrailer(true)}
                  className="group flex min-h-14 min-w-0 flex-1 items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-white transition-all backdrop-blur-xl hover:bg-white/10 active:scale-95 sm:flex-none sm:gap-4 sm:px-10 sm:py-5"
                >
                  <div className="rounded-full bg-purple-600/20 p-1.5 sm:p-2">
                    <PlayIcon className="h-3 w-3 sm:h-4 sm:w-4 text-purple-500 transition-transform group-hover:scale-125" />
                  </div>
                  <span>{t("Trailer")}</span>
                </button>
              )}

              <button
                aria-pressed={isFav}
                aria-busy={favoritePending}
                aria-label={
                  favoritePending
                    ? isFav
                      ? t("Removing from favorites")
                      : t("Adding to favorites")
                    : isFav
                      ? t("Remove from favorites")
                      : t("Add to favorites")
                }
                disabled={favoritePending}
                onClick={() => toggleFavorite(movie)}
                className={`hero-favorite flex min-h-14 flex-1 items-center justify-center gap-3 rounded-2xl border-2 px-4 py-4 font-black transition-all backdrop-blur-xl active:scale-95 sm:flex-none sm:gap-4 sm:px-10 sm:py-5 ${
                  isFav
                    ? "border-red-500 bg-red-500/20 text-red-500 shadow-lg shadow-red-500/20"
                    : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {favoritePending ? (
                  <ArrowPathIcon className="h-5 w-5 animate-spin sm:h-6 sm:w-6" />
                ) : isFav ? (
                  <HeartIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                ) : (
                  <HeartOutline className="h-5 w-5 sm:h-6 sm:w-6" />
                )}
                <span className="text-sm font-semibold">
                  {favoritePending
                    ? isFav
                      ? t("Removing...")
                      : t("Saving...")
                    : t("Favorite")}
                </span>
              </button>

              <aside
                aria-label={t("Recent visitors")}
                className="flex min-h-14 w-full shrink-0 items-center justify-center gap-2 rounded-full border border-white/10 bg-slate-950/55 px-3 py-2 backdrop-blur-xl sm:w-fit"
              >
                <SiteVisitCount compact />
                <span
                  aria-hidden="true"
                  className="h-6 w-px shrink-0 bg-white/15"
                />
                <RecentVisitors compact />
              </aside>
            </div>
          </div>
        </div>
      </div>

      {/* ── Nav arrows ── */}
      <div className="absolute inset-y-0 left-0 hidden lg:flex items-center px-10 z-30">
        <NavButton label={t("Previous featured movie")} onClick={handlePrev}>
          <ChevronLeftIcon className="h-6 w-6 sm:h-8 sm:w-8" />
        </NavButton>
      </div>
      <div className="absolute inset-y-0 right-0 hidden lg:flex items-center px-10 z-30">
        <NavButton label={t("Next featured movie")} onClick={handleNext}>
          <ChevronRightIcon className="h-6 w-6 sm:h-8 sm:w-8" />
        </NavButton>
      </div>

      {/* ── Dot indicators ── */}
      <div className="absolute bottom-1 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 sm:bottom-8 sm:gap-2">
        {featured.map((_, idx) => (
          <button
            key={idx}
            aria-label={t("Show featured movie {number}", {
              number: idx + 1,
            })}
            aria-pressed={idx === currentIndex}
            onClick={() => goTo(idx)}
            className="flex h-11 min-w-11 shrink-0 items-center justify-center rounded-full"
          >
            <span
              aria-hidden="true"
              className={`h-2 rounded-full transition-all duration-500 ${
                idx === currentIndex
                  ? "w-10 bg-purple-600 shadow-lg shadow-purple-500/50 sm:w-14"
                  : "w-3 bg-white/30"
              }`}
            />
          </button>
        ))}
      </div>

      {/* ── Trailer modal ── */}
      {showTrailer && movie.trailerKey && (
        <TrailerModal movie={movie} onClose={() => setShowTrailer(false)} />
      )}
    </section>
  );
};

export default memo(HeroSection);
