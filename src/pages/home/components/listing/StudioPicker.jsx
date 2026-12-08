import { useEffect, useRef, useState } from "react";
import { IMAGE_BASE_URL } from "../../../../services/tmdb/tmdbConfig";
import { tmdbService } from "../../../../services/tmdbService";

const STUDIOS = [
  { id: 2, name: "Disney" },
  { id: 3, name: "Pixar" },
  { id: 420, name: "Marvel" },
  { id: 1, name: "Star Wars" },
  { id: 7521, name: "National Geographic" },
  { id: 213, name: "Netflix" },
  { id: 9993, name: "DC" },
  { id: 174, name: "Warner Bros." },
  { id: 33, name: "Universal" },
  { id: 34, name: "Sony Pictures" },
  { id: 521, name: "DreamWorks" },
  { id: 25, name: "20th Century Fox" },
];

const StudioLogoGroup = ({
  studioDetails,
  failedLogos,
  onLogoError,
  isDuplicate = false,
}) => (
  <ul
    aria-hidden={isDuplicate}
    className="studio-marquee-group flex shrink-0 items-center gap-3 pr-3"
  >
    {STUDIOS.map((studio) => {
      const logoPath = studioDetails[studio.id]?.logo_path;
      const logoUrl =
        logoPath && !failedLogos.has(studio.id)
          ? `${IMAGE_BASE_URL}/w300${logoPath}`
          : "";

      return (
        <li key={studio.id} className="studio-logo-card">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={studio.name}
              loading="lazy"
              decoding="async"
              className="max-h-9 max-w-full object-contain sm:max-h-12"
              onError={() => onLogoError(studio.id)}
            />
          ) : (
            <span className="px-2 text-center text-xs font-extrabold tracking-wide text-white sm:text-base">
              {studio.name}
            </span>
          )}
        </li>
      );
    })}
  </ul>
);

const StudioPicker = () => {
  const sectionRef = useRef(null);
  const [shouldLoadLogos, setShouldLoadLogos] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window),
  );
  const [studioDetails, setStudioDetails] = useState({});
  const [failedLogos, setFailedLogos] = useState(() => new Set());

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoadLogos(true);
        observer.disconnect();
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
          return [studio.id, await tmdbService.getCompanyDetails(studio.id)];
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

  const handleLogoError = (studioId) => {
    setFailedLogos((current) => new Set(current).add(studioId));
  };

  const groupProps = {
    studioDetails,
    failedLogos,
    onLogoError: handleLogoError,
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Movie studios"
      className="mx-auto mt-4 w-full max-w-[1600px] overflow-hidden px-4 sm:mt-6 sm:px-6 lg:px-24 xl:px-40"
    >
      <div className="studio-marquee">
        <div className="studio-marquee-track">
          <StudioLogoGroup {...groupProps} />
          <StudioLogoGroup {...groupProps} isDuplicate />
        </div>
      </div>
    </section>
  );
};

export default StudioPicker;
