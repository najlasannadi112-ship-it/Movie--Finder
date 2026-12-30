import axios from "axios";

// TVmaze est une API publique gratuite qui ne demande pas de clé API.
const api = axios.create({
  baseURL: "https://api.tvmaze.com",
  timeout: 10000,
});

export async function getPopularShows() {
  const response = await api.get("/shows", { params: { page: 0 } });
  return response.data;
}

export async function searchShows(query) {
  const response = await api.get("/search/shows", { params: { q: query } });
  return response.data.map((item) => item.show);
}

export async function getShowById(id) {
  const response = await api.get(`/shows/${id}`, { params: { embed: "cast" } });
  return response.data;
}