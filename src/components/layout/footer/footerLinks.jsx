import {
  FaFacebookF,
  FaTelegramPlane,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";

export const EXPLORE_LINKS = [
  { to: "/", label: "Home" },
  { to: "/movies", label: "Movies" },
  { to: "/trending", label: "Trending" },
  { to: "/upcoming", label: "Upcoming" },
];

export const LIBRARY_LINKS = [
  { to: "/watchlist", label: "Watchlist" },
  { to: "/history", label: "History" },
  { to: "/favorites", label: "Favorites" },
  { to: "/notifications", label: "Notifications" },
];

export const GENRE_LINKS = [
  { to: "/movies?genre=28", label: "Action" },
  { to: "/movies?genre=35", label: "Comedy" },
  { to: "/movies?genre=27", label: "Horror" },
  { to: "/movies?genre=878", label: "Sci-Fi" },
  { to: "/movies?genre=16", label: "Animation" },
  { to: "/movies?genre=18", label: "Drama" },
];

export const SOCIAL_LINKS = [
  {
    href: "https://t.me/",
    label: "Telegram",
    icon: <FaTelegramPlane aria-hidden="true" />,
  },
  {
    href: "https://www.youtube.com/",
    label: "YouTube",
    icon: <FaYoutube aria-hidden="true" />,
  },
  {
    href: "https://www.tiktok.com/",
    label: "TikTok",
    icon: <FaTiktok aria-hidden="true" />,
  },
  {
    href: "https://www.facebook.com/",
    label: "Facebook",
    icon: <FaFacebookF aria-hidden="true" />,
  },
];
