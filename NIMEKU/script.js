
const animeList = [
  {
    id: "solo-leveling",
    title: "Solo Leveling",
    genre: "Action • Fantasy",
    categories: ["action", "fantasy"],
    description: "Petualangan seorang hunter yang berusaha menjadi semakin kuat.",
    image: "https://placehold.co/400x550/151b2a/ffffff?text=Solo+Leveling"
  },
  {
    id: "demon-slayer",
    title: "Demon Slayer",
    genre: "Action • Adventure",
    categories: ["action", "adventure"],
    description: "Petualangan Tanjiro menghadapi para iblis.",
    image: "https://placehold.co/400x550/151b2a/ffffff?text=Demon+Slayer"
  },
  {
    id: "frieren",
    title: "Frieren",
    genre: "Adventure • Fantasy",
    categories: ["adventure", "fantasy"],
    description: "Perjalanan seorang penyihir elf.",
    image: "https://placehold.co/400x550/151b1a/ffffff?text=Frieren"
  },
  {
    id: "one-piece",
    title: "One Piece",
    genre: "Adventure • Action",
    categories: ["adventure", "action"],
    description: "Petualangan mencari harta karun legendaris.",
    image: "https://placehold.co/400x550/151b2a/ffffff?text=One+Piece"
  },
  {
    id: "jujutsu-kaisen",
    title: "Jujutsu Kaisen",
    genre: "Action • Supernatural",
    categories: ["action", "supernatural"],
    description: "Pertarungan melawan kutukan berbahaya.",
    image: "https://placehold.co/400x550/151b2a/ffffff?text=Jujutsu+Kaisen"
  }
];

const animeContainer = document.getElementById("anime-list");
const searchInput = document.getElementById("search-anime");
const genreFilter = document.getElementById("genre-filter");
const resultCount = document.getElementById("result-count");

function displayAnime() {
  const keyword = searchInput.value.toLowerCase().trim();
  const selectedGenre = genreFilter.value;

  const filteredAnime = animeList.filter(anime => {
    const matchesSearch =
      anime.title.toLowerCase().includes(keyword);

    const matchesGenre =
      selectedGenre === "all" ||
      anime.categories.includes(selectedGenre);

    return matchesSearch && matchesGenre;
  });

  resultCount.textContent =
    "Menampilkan " + filteredAnime.length + " anime";

  if (filteredAnime.length === 0) {
    animeContainer.innerHTML =
      "<p class='empty-result'>Anime tidak ditemukan.</p>";
    return;
  }

  animeContainer.innerHTML = filteredAnime.map(anime => `
    <a class="anime-card"
       href="detail.html?id=${encodeURIComponent(anime.id)}">
      <img src="${anime.image}" alt="${anime.title}">
      <div class="anime-info">
        <h3>${anime.title}</h3>
        <p>${anime.genre}</p>
        <span class="detail-button">Lihat Detail →</span>
      </div>
    </a>
  `).join("");
}

searchInput.addEventListener("input", displayAnime);
genreFilter.addEventListener("change", displayAnime);

displayAnime();
