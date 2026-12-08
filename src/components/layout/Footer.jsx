import { EXPLORE_LINKS, GENRE_LINKS, SOCIAL_LINKS } from "./footer/footerLinks";
import React, { memo } from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

// ─── Data: nav, genre & social links ──────────────────────────────────────────

// ─── Footer: brand, links & genres ────────────────────────────────

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-[1.25fr_repeat(3,minmax(0,1fr))] lg:gap-x-12">
          <div className="col-span-2 space-y-3 text-center lg:col-span-1 lg:text-left">
            <img
              src="/images/logo.svg"
              alt={t("CineMax Logo")}
              className="mx-auto h-10 w-auto sm:h-11 lg:mx-0"
              loading="lazy"
              decoding="async"
            />
            <p className="text-xs font-semibold tracking-wide text-purple-300">
              {t("Discover. Track. Watch.")}
            </p>
            <p className="mx-auto max-w-sm text-sm leading-6 text-gray-400 lg:mx-0">
              {t(
                "Your ultimate destination for the latest blockbusters and timeless classics. Explore, discover, and enjoy the world of cinema.",
              )}
            </p>

            <div className="flex justify-center gap-2 lg:justify-start">
              {SOCIAL_LINKS.map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-purple-400/50 hover:text-white"
                >
                  {icon}
                </a>
              ))}
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-gray-500">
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

          <nav
            aria-labelledby="footer-legal-heading"
            className="text-left text-sm"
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

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row">
          <p className="text-center text-xs text-gray-500 sm:text-left">
            &copy; {currentYear} CineMax. {t("All rights reserved.")}
          </p>

          <p className="flex items-center gap-1.5 text-center text-xs text-gray-500 sm:text-right">
            <FaHeart size={10} className="text-red-500" aria-hidden="true" />
            {t("Built with React, Vite & Firebase")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);
