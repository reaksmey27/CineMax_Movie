import {
  EXPLORE_LINKS,
  GENRE_LINKS,
  LIBRARY_LINKS,
  SOCIAL_LINKS,
} from "./footer/footerLinks";
import React, { memo } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-col items-center justify-between gap-3 border-b border-white/10 pb-5 sm:flex-row">
          <Link to="/" aria-label={t("Home")} className="shrink-0">
            <img
              src="/images/logo.svg"
              alt={t("CineMax Logo")}
              className="h-10 w-auto sm:h-11"
              loading="lazy"
              decoding="async"
            />
          </Link>
          <p className="text-xs font-semibold tracking-wide text-purple-300">
            {t("Discover. Track. Watch.")}
          </p>
          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={t(`CineMax on ${label}`)}
                title={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-purple-400/50 hover:bg-purple-500/10 hover:text-white"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-8 py-7 sm:grid-cols-3 sm:gap-x-10 lg:grid-cols-5 lg:gap-x-8">
          <div className="col-span-2 max-w-sm space-y-3 text-sm leading-6 text-gray-400 sm:col-span-3 lg:col-span-1">
            <p>
              {t(
                "Your ultimate destination for the latest blockbusters and timeless classics. Explore, discover, and enjoy the world of cinema.",
              )}
            </p>
            <p className="text-xs leading-relaxed text-gray-500">
              {t(
                "This product uses the TMDB API but is not endorsed or certified by TMDB.",
              )}{" "}
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 underline underline-offset-2 hover:text-purple-400"
              >
                TMDB
              </a>
            </p>
          </div>

          <nav aria-label={t("Explore")} className="text-left text-sm">
            <h3 className="footer-column-title">{t("Explore")}</h3>
            <ul className="space-y-1 text-gray-400">
              {EXPLORE_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="footer-link">
                    {t(label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("Your library")} className="text-left text-sm">
            <h3 className="footer-column-title">{t("Your library")}</h3>
            <ul className="space-y-1 text-gray-400">
              {LIBRARY_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="footer-link">
                    {t(label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-genres-heading" className="text-left">
            <h3 id="footer-genres-heading" className="footer-column-title">
              {t("Browse by genre")}
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 text-sm">
              {GENRE_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="footer-link">
                    {t(label)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <Link
                to="/movies"
                className="footer-link font-semibold text-purple-300 hover:text-white"
              >
                {t("Browse all movies")} →
              </Link>
            </div>
          </nav>

          <nav aria-label={t("Resources")} className="text-left text-sm">
            <h3 className="footer-column-title">{t("Resources")}</h3>
            <ul className="space-y-1 text-gray-400">
              <li>
                <a
                  href="https://www.themoviedb.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link"
                >
                  {t("Movie data by TMDB")}
                </a>
              </li>
              <li>
                <a
                  href="https://developer.themoviedb.org/docs"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link"
                >
                  {t("TMDB API documentation")}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-2 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row">
          <p className="text-center text-xs text-gray-500 sm:text-left">
            &copy; {currentYear} CineMax. {t("All rights reserved.")}
          </p>

          <nav
            aria-label={t("Legal")}
            className="flex items-center gap-5 text-xs text-gray-500"
          >
            <Link to="/privacy" className="transition hover:text-purple-300">
              {t("Privacy Policy")}
            </Link>
            <Link to="/terms" className="transition hover:text-purple-300">
              {t("Terms of Use")}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);
