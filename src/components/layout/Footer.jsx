import { EXPLORE_LINKS, GENRE_LINKS, SOCIAL_LINKS } from "./footer/footerLinks";
import React, { memo } from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";
import SiteVisitCount from "./footer/SiteVisitCount";
import RecentVisitors from "./footer/RecentVisitors";

// ─── Data: nav, genre & social links ──────────────────────────────────────────

// ─── Footer: brand, links & genres ────────────────────────────────

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-slate-950">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-purple-500/70 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-[1.2fr_0.75fr_1.2fr_0.75fr]">
          <div className="space-y-4 text-center sm:col-span-2 md:text-left xl:col-span-1">
            <img
              src="/images/logo.svg"
              alt={t("CineMax Logo")}
              className="mx-auto h-10 w-auto sm:h-12 md:mx-0"
              loading="lazy"
              decoding="async"
            />
            <p className="text-xs font-black uppercase tracking-[0.24em] text-purple-300">
              {t("Discover. Track. Watch.")}
            </p>
            <p className="mx-auto max-w-sm text-sm leading-7 text-gray-400 md:mx-0">
              {t(
                "Your ultimate destination for the latest blockbusters and timeless classics. Explore, discover, and enjoy the world of cinema.",
              )}
            </p>

            <div className="flex justify-center gap-3 md:justify-start">
              {SOCIAL_LINKS.map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-400 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/60 hover:bg-purple-500/10 hover:text-white focus-visible:text-white"
                >
                  {icon}
                </a>
              ))}
            </div>
            <SiteVisitCount />
            <RecentVisitors />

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

          <nav
            aria-label={t("Explore")}
            className="text-center text-sm md:text-left"
          >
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

          <nav
            aria-labelledby="footer-genres-heading"
            className="text-center md:text-left"
          >
            <h3 id="footer-genres-heading" className="footer-column-title">
              {t("Browse by genre")}
            </h3>
            <ul className="flex flex-wrap justify-center gap-2 md:justify-start">
              {GENRE_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-300 transition duration-200 hover:border-purple-400/60 hover:bg-purple-500/10 hover:text-purple-200"
                  >
                    {t(label)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <Link
                to="/movies"
                className="mt-1 inline-flex text-xs font-semibold text-purple-300 transition hover:text-white"
              >
                {t("Browse all movies")} →
              </Link>
            </div>
          </nav>

          <nav
            aria-labelledby="footer-legal-heading"
            className="text-center text-sm md:text-left"
          >
            <h3 id="footer-legal-heading" className="footer-column-title">
              {t("Legal & Resources")}
            </h3>
            <ul className="space-y-1 text-gray-400">
              <li>
                <Link to="/privacy" className="footer-link">
                  {t("Privacy Policy")}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="footer-link">
                  {t("Terms of Use")}
                </Link>
              </li>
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

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 md:flex-row">
          <p className="text-center text-xs text-gray-500 md:text-left">
            &copy; {currentYear} CineMax. {t("All rights reserved.")}
          </p>

          <p className="flex items-center gap-1.5 text-center text-xs text-gray-500 md:text-right">
            <FaHeart size={10} className="text-red-500" aria-hidden="true" />
            {t("Built with React, Vite & Firebase")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);
