import React, { useEffect, useRef, useState } from "react";
import {
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/outline";
import PlaybackReport from "./PlaybackReport";
import usePlaybackHistory from "../../../../hooks/movies/usePlaybackHistory";
import { useLanguage } from "../../../../context/LanguageContext";

// ─── Helpers: source & track resolution ───────────────────────────────────────

const resolveValue = (value, movie) => {
  if (typeof value === "function") {
    return value(movie);
  }

  return value || "";
};

const resolveTracks = (value, movie) => {
  const tracks = typeof value === "function" ? value(movie) : value;
  return Array.isArray(tracks) ? tracks : [];
};

// ─── MoviePlayer: embedded playback frame ─────────────────────────────────────

const MoviePlayer = ({
  movie,
  SERVERS,
  activeServer,
  currentServer,
  currentServerUrl,
  iframeLoading,
  playerMessage,
  playerInstance,
  nextServerName,
  onServerChange,
  onIframeLoad,
  onIframeError,
  onNextServer,
  onReloadPlayer,
}) => {
  const { t } = useLanguage();
  const iframeRef = useRef(null);
  const playerShellRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);
  const { initialPosition, persist, saveError, retrySave } = usePlaybackHistory(
    movie,
    currentServer,
    iframeRef,
  );
  const embedUrl = new URL(currentServerUrl);
  if (currentServer.supportsProgress && initialPosition > 0)
    embedUrl.searchParams.set("startAt", String(Math.floor(initialPosition)));
  const saveVideo = (event, force = false) => {
    const video = event.currentTarget;
    if (Number.isFinite(video.duration) && video.duration > 0)
      persist(
        {
          positionSeconds: Math.min(video.currentTime, video.duration),
          durationSeconds: video.duration,
          completed: video.ended,
          playing: !video.paused && !video.seeking && !video.ended,
        },
        force,
      );
  };
  // ─── Derived: active video URL & tracks ───────────────────────────────────────

  const movieVideoUrl = resolveValue(movie?.videoUrl, movie);
  const serverVideoUrl = resolveValue(currentServer?.videoUrl, movie);
  const activeVideoUrl = serverVideoUrl || movieVideoUrl;
  const subtitleTracks = [
    ...resolveTracks(movie?.subtitleTracks, movie),
    ...resolveTracks(currentServer?.subtitleTracks, movie),
  ];
  const hasDirectVideo = Boolean(activeVideoUrl);

  useEffect(() => {
    const syncFullscreenState = () =>
      setIsFullscreen(document.fullscreenElement === playerShellRef.current);
    document.addEventListener("fullscreenchange", syncFullscreenState);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreenState);
  }, []);

  const toggleFullscreen = async () => {
    const playerShell = playerShellRef.current;
    if (!playerShell) return;

    try {
      setFullscreenError(false);
      if (document.fullscreenElement === playerShell) {
        await document.exitFullscreen();
      } else if (playerShell.requestFullscreen) {
        await playerShell.requestFullscreen();
      } else {
        setFullscreenError(true);
      }
    } catch {
      setFullscreenError(true);
    }
  };

  // ─── Render: server tabs & frame ──────────────────────────────────────────────

  return (
    <div className="space-y-6">
      <p className="text-sm text-[var(--color-text-muted)]">
        {currentServer.supportsProgress || hasDirectVideo
          ? t("Your progress is saved so you can continue watching later.")
          : t(
              "This movie is saved in History. This server does not support exact-time resume.",
            )}
      </p>
      {saveError && (
        <p role="alert" className="text-amber-300">
          {t("Could not save watch history.")}{" "}
          <button onClick={retrySave} className="underline">
            {t("Try again")}
          </button>
        </p>
      )}
      <div className="flex flex-nowrap sm:flex-wrap gap-3 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
        {SERVERS.map((server) => (
          <button
            key={server.name}
            aria-pressed={activeServer === server.name}
            onClick={() => onServerChange(server.name)}
            className={`shrink-0 px-6 py-2 rounded-full text-sm font-semibold  transition-all ${
              activeServer === server.name
                ? "bg-purple-600 text-white shadow-lg shadow-purple-600/40"
                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5"
            }`}
          >
            {server.name}
          </button>
        ))}
      </div>

      <div className="mx-auto w-full max-w-5xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
          <div className="space-y-1">
            <p aria-live="polite" className="text-sm font-semibold text-white">
              {t("Now playing on {server}", { server: activeServer })}
            </p>
            <p className="text-sm font-bold text-gray-400">
              {t(currentServer.description)}
            </p>
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-300">
              {t(currentServer.qualityLabel)}
            </span>
            <button
              type="button"
              onClick={onReloadPlayer}
              className="min-h-11 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 active:scale-95"
            >
              {t("Reload player")}
            </button>
            {SERVERS.length > 1 && (
              <button
                type="button"
                onClick={onNextServer}
                className="min-h-11 rounded-full bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 active:scale-95"
              >
                {t("Try {server}", { server: nextServerName })}
              </button>
            )}
          </div>
        </div>

        <div
          ref={playerShellRef}
          className="movie-player-screen relative w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl sm:rounded-3xl"
        >
          <div className="aspect-video bg-black">
            {hasDirectVideo ? (
              <video
                key={`${activeVideoUrl}-${playerInstance}`}
                className="h-full w-full bg-black"
                controls
                autoPlay
                playsInline
                preload="metadata"
                onLoadedData={onIframeLoad}
                onLoadedMetadata={(event) => {
                  event.currentTarget.currentTime = initialPosition;
                }}
                onTimeUpdate={saveVideo}
                onSeeked={(event) => saveVideo(event, true)}
                onPause={(event) => saveVideo(event, true)}
                onEnded={(event) => saveVideo(event, true)}
                onError={onIframeError}
                poster={movie?.backdropImage || movie?.image || ""}
              >
                <source src={activeVideoUrl} />
                {subtitleTracks.map((track) => (
                  <track
                    key={`${track.src}-${track.lang || track.srclang || "subtitles"}`}
                    kind={track.kind || "subtitles"}
                    src={track.src}
                    srcLang={track.lang || track.srclang || "en"}
                    label={track.label || track.lang || t("Subtitles")}
                    default={track.default}
                  />
                ))}
              </video>
            ) : (
              <iframe
                ref={iframeRef}
                key={`${currentServerUrl}-${playerInstance}`}
                src={embedUrl.toString()}
                className="h-full w-full bg-black"
                frameBorder="0"
                scrolling="no"
                sandbox="allow-scripts allow-same-origin allow-presentation"
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
                title={t("Cinema Player")}
                onLoad={onIframeLoad}
                onError={onIframeError}
              />
            )}
          </div>
          {iframeLoading && (
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 px-8 backdrop-blur-sm"
            >
              <div className="h-4 w-2/3 max-w-64 animate-pulse rounded-full bg-white/20" />
              <div className="h-3 w-1/2 max-w-44 animate-pulse rounded-full bg-white/10" />
              <div className="h-3 w-1/3 max-w-32 animate-pulse rounded-full bg-white/5" />
            </div>
          )}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-pressed={isFullscreen}
            aria-label={
              isFullscreen ? t("Minimize player") : t("Expand player")
            }
            title={isFullscreen ? t("Minimize player") : t("Expand player")}
            className="absolute right-3 top-3 z-10 flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isFullscreen ? (
              <ArrowsPointingInIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <ArrowsPointingOutIcon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
        {fullscreenError && (
          <p role="status" className="text-center text-sm text-amber-300">
            {t("Fullscreen is not available for this player.")}
          </p>
        )}

        <p className="text-center text-sm font-bold text-[var(--color-text-muted)]">
          {hasDirectVideo
            ? t(
                "Use the caption button in the player controls if subtitle tracks are available.",
              )
            : t(
                "Softer streams usually look better at this size or in fullscreen than stretched edge to edge.",
              )}
        </p>

        {hasDirectVideo && subtitleTracks.length === 0 && (
          <p className="text-center text-sm font-bold text-amber-300">
            {t("This video source does not include subtitle tracks yet.")}
          </p>
        )}
      </div>

      <PlaybackReport
        key={`${movie.id}-${activeServer}`}
        movie={movie}
        server={activeServer}
      />
      <div className="p-4 bg-purple-600/10 border border-purple-500/20 rounded-2xl flex items-center gap-3">
        <div className="h-2 w-2 bg-purple-500 rounded-full animate-pulse" />
        <p className="text-sm sm:text-sm text-purple-300 font-bold">
          {t(
            "Tip: Switch servers if the picture looks soft or the stream is slow.",
          )}
        </p>
      </div>

      {playerMessage && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm text-red-300 font-bold">{t(playerMessage)}</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={onReloadPlayer}
              className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold active:scale-95"
            >
              {t("Reload")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoviePlayer;
