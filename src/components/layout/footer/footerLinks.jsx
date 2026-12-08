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
    href: "https://t.me/Smey_Quality27",
    label: "Telegram",
    brandClass: "border-transparent bg-[#229ED9] text-white hover:bg-[#1687bd]",
    icon: <FaTelegramPlane aria-hidden="true" />,
  },
  {
    href: "https://youtube.com/@smeyquality27?si=wqbY9hgMVClPOeqQ",
    label: "YouTube",
    brandClass: "border-transparent bg-[#FF0033] text-white hover:bg-[#d9002b]",
    icon: <FaYoutube aria-hidden="true" />,
  },
  {
    href: "https://www.tiktok.com/@smey_quality27",
    label: "TikTok",
    brandClass:
      "border-transparent bg-[#111111] text-white shadow-[2px_0_0_#25f4ee,-2px_0_0_#fe2c55] hover:bg-black",
    icon: <FaTiktok aria-hidden="true" />,
  },
  {
    href: "https://www.facebook.com/share/1DsuUHGMBJ/?mibextid=wwXIfr",
    label: "Facebook",
    brandClass: "border-transparent bg-[#1877F2] text-white hover:bg-[#0e63d4]",
    icon: <FaFacebookF aria-hidden="true" />,
  },
];
