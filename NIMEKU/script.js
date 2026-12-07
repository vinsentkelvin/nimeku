
const animeData = [
  {
    title: "Solo Leveling",
    genre: "Action",
    year: 2024,
    rating: "9.0",
    image: "https://placehold.co/400x560/17142b/ffffff?text=Solo+Leveling"
  },
  {
    title: "Demon Slayer",
    genre: "Action",
    year: 2019,
    rating: "9.0",
    image: "https://placehold.co/400x560/211414/ffffff?text=Demon+Slayer"
  },
  {
    title: "Attack on Titan",
    genre: "Action",
    year: 2013,
    rating: "9.1",
    image: "https://placehold.co/400x560/202020/ffffff?text=Attack+on+Titan"
  },
  {
    title: "Frieren",
    genre: "Fantasy",
    year: 2023,
    rating: "9.3",
    image: "https://placehold.co/400x560/172334/ffffff?text=Frieren"
  },
  {
    title: "One Piece",
    genre: "Adventure",
    year: 1999,
    rating: "9.0",
    image: "https://placehold.co/400x560/182b40/ffffff?text=One+Piece"
  },
  {
    title: "Jujutsu Kaisen",
    genre: "Action",
    year: 2020,
    rating: "8.8",
    image: "https://placehold.co/400x560/24172e/ffffff?text=Jujutsu+Kaisen"
  },
  {
    title: "Spy x Family",
    genre: "Comedy",
    year: 2022,
    rating: "8.5",
    image: "https://placehold.co/400x560/26352a/ffffff?text=Spy+x+Family"
  },
  {
    title: "Your Name",
    genre: "Romance",
    year: 2016,
    rating: "8.9",
    image: "https://placehold.co/400x560/26334a/ffffff?text=Your+Name"
  },
  {
    title: "Violet Evergarden",
    genre: "Drama",
    year: 2018,
    rating: "8.9",
    image: "https://placehold.co/400x560/29374b/ffffff?text=Violet+Evergarden"
  }
];

const animeList = document.getElementById("anime-list");
const searchInput = document.getElementById("search-anime");
const genreFilter = document.getElementById("genre-filter");
const resultCount = document.getElementById("result-count");

function displayAnime(anime) {
  if (!animeList) return;

  if (anime.length === 0) {
    animeList.innerHTML =
      '<p class="empty-message">Anime tidak ditemukan. Coba judul lain.</p>';
  } else {
    animeList.innerHTML = anime.map(item => `
      <article class="anime-card">
        <a href="detail.html?anime=${encodeURIComponent(item.title)}">
          <img
            src="${item.image}"
            alt="Poster ${item.title}"
            loading="lazy"
          >
          <div class="anime-info">
            <h3>${item.title}</h3>
            <p>${item.genre} • ${item.year}</p>
            <p class="anime-rating">★ ${item.rating}</p>
          </div>
        </a>
      </article>
    `).join("");
  }

  if (resultCount) {
    resultCount.textContent = `${anime.length} anime ditemukan`;
  }
}

function filterAnime() {
  const keyword = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;

  const filtered = animeData.filter(item => {
    const matchesTitle = item.title.toLowerCase().includes(keyword);
    const matchesGenre = genre === "all" || item.genre === genre;

    return matchesTitle && matchesGenre;
  });

  displayAnime(filtered);
}

if (searchInput && genreFilter) {
  searchInput.addEventListener("input", filterAnime);
  genreFilter.addEventListener("change", filterAnime);
}

displayAnime(animeData);
