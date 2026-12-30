
const movies = [
  {
    id: 1,
    title: "John Wick",
    poster_path: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    release_date: "2014-10-24",
    overview: "Un ancien tueur à gages reprend du service pour affronter ses ennemis."
  },
  {
    id: 2,
    title: "Fast & Furious 7",
    poster_path: "https://image.tmdb.org/t/p/w500/ktofZ9Htrjiy0P6LEowsDaxd3Ri.jpg",
    release_date: "2015-04-03",
    overview: "Une équipe de pilotes affronte un nouvel ennemi dangereux."
  },
  {
    id: 3,
    title: "Jurassic World",
    poster_path: "https://image.tmdb.org/t/p/w500/A0LZHXUzo5C60Oahvt7VxvwuzHw.jpg",
    release_date: "2015-06-12",
    overview: "Un parc rempli de dinosaures devient incontrôlable."
  },
  {
    id: 4,
    title: "Transformers",
    poster_path: "https://image.tmdb.org/t/p/w500/1P7w3AImoEOWJX7nn3fdaKDfEQA.jpg",
    release_date: "2007-07-03",
    overview: "Des robots extraterrestres arrivent sur Terre."
  },
  {
    id: 5,
    title: "Mission Impossible Fallout",
    poster_path: "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg",
    release_date: "2018-07-27",
    overview: "Ethan Hunt doit empêcher une catastrophe mondiale."
  },
  {
    id: 6,
    title: "Jumanji",
    poster_path: "https://image.tmdb.org/t/p/w500/bXrZ5iHBEjH7WMidbUDQ0U2xbmr.jpg",
    release_date: "2017-12-20",
    overview: "Quatre amis découvrent un jeu vidéo plein de dangers."
  },
  {
    id: 7,
    title: "Spider-Man No Way Home",
    poster_path: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    release_date: "2021-12-17",
    overview: "Spider-Man affronte de nouveaux ennemis venus d'autres univers."
  },
  {
    id: 8,
    title: "Avengers Endgame",
    poster_path: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    release_date: "2019-04-26",
    overview: "Les Avengers tentent de sauver l'univers."
  },
  {
    id: 9,
    title: "Avatar",
    poster_path: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    release_date: "2009-12-18",
    overview: "Une aventure extraordinaire sur la planète Pandora."
  },
  {
    id: 10,
    title: "Dune Part Two",
    poster_path: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    release_date: "2024-03-01",
    overview: "Paul Atreides rejoint les Fremen pour combattre ses ennemis."
  },
  {
    id: 11,
    title: "The Super Mario Bros Movie",
    poster_path: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
    release_date: "2023-04-05",
    overview: "Mario part dans une aventure fantastique pour sauver son royaume."
  },
  {
    id: 12,
    title: "Harry Potter",
    poster_path: "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    release_date: "2001-11-16",
    overview: "Harry découvre le monde magique de Poudlard."
  }
];

export const getMovies = async () => movies;

export const searchMovies = async (name) =>
  movies.filter((movie) =>
    movie.title.toLowerCase().includes(name.toLowerCase())
  );

export const getMovieDetails = async (id) =>
  movies.find((movie) => movie.id === Number(id));
