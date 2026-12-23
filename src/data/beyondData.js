import sportsImg from "../assets/sports.jpg";
import guitarImg from "../assets/guitar.jpg";
import moviesImg from "../assets/movies.jpg";

// Draft placeholder content — swap in your real hobbies, text, and imported photos anytime.
export const HOBBIES = [
  {
    slug: "sports",
    title: "Sports",
    teaser: "",
    paragraphs: [],
    highlights: [],
    images: [
      { src: sportsImg, label: "Sports" },
      { src: null, label: "Add photo 02" },
      { src: null, label: "Add photo 03" },
    ],
  },
  {
    slug: "entertainment",
    title: "Entertainment",
    teaser: "",
    paragraphs: [],
    highlights: [],
    images: [
      { src: moviesImg, label: "Entertainment" },
      { src: null, label: "Add photo 02" },
    ],
  },
  {
    slug: "music",
    title: "Music",
    teaser: "",
    paragraphs: [],
    highlights: [],
    images: [
      { src: guitarImg, label: "Music" },
      { src: null, label: "Add photo 02" },
    ],
  },
];
