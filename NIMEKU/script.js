
const animeData = [
  {
    title: "Solo Leveling",
    genre: "Action",
    year: "2024",
    rating: "9.0",
    image: "https://placehold.co/400x560/17142b/ffffff?text=Solo+Leveling",
    description: "Petualangan Sung Jinwoo menjadi hunter terkuat."
  },
  {
    title: "Demon Slayer",
    genre: "Action",
    year: "2019",
    rating: "9.0",
    image: "https://placehold.co/400x560/211414/ffffff?text=Demon+Slayer",
    description: "Tanjiro berjuang menyelamatkan adiknya dari iblis."
  },
  {
    title: "Attack on Titan",
    genre: "Action",
    year: "2013",
    rating: "9.1",
    image: "https://placehold.co/400x560/202020/ffffff?text=Attack+on+Titan",
    description: "Manusia berjuang bertahan hidup dari serangan Titan."
  },
  {
    title: "Frieren",
    genre: "Fantasy",
    year: "2023",
    rating: "9.3",
    image: "https://placehold.co/400x560/172334/ffffff?text=Frieren",
    description: "Perjalanan seorang elf memahami arti kehidupan."
  },
  {
    title: "One Piece",
    genre: "Adventure",
    year: "1999",
    rating: "9.0",
    image: "https://placehold.co/400x560/182b40/ffffff?text=One+Piece",
    description: "Petualangan Luffy mencari harta karun legendaris."
  },
  {
    title: "Jujutsu Kaisen",
    genre: "Action",
    year: "2020",
    rating: "8.8",
    image: "https://placehold.co/400x560/24172e/ffffff?text=Jujutsu+Kaisen",
    description: "Yuji Itadori menghadapi kutukan berbahaya."
  },
  {
    title: "Spy x Family",
    genre: "Comedy",
    year: "2022",
    rating: "8.5",
    image: "https://placehold.co/400x560/26352a/ffffff?text=Spy+x+Family",
    description: "Kisah keluarga palsu dengan rahasia masing-masing."
  },
  {
    title: "Your Name",
    genre: "Romance",
    year: "2016",
    rating: "8.9",
    image: "https://placehold.co/400x560/26334a/ffffff?text=Your+Name",
    description: "Dua remaja terhubung melalui kejadian misterius."
  }
];

const animeList = document.getElementById("anime-list");
const searchInput = document.getElementById("search-anime");
const genreFilter = document.getElementById("genre-filter");
const resultCount = document.getElementById("result-count");

function displayAnime(data) {
  if (!animeList) return;

  if (data.length === 0) {
    animeList.innerHTML = `
      <p class="empty-message">Anime tidak ditemukan.</p>
    `;
  } else {
    animeList.innerHTML = data.map((anime, index) => `
      <article class="anime-card">
        <a href="detail.html?anime=${encodeURIComponent(anime.title)}">
          <img src="${anime.image}" alt="${anime.title}" loading="lazy">
          <div class="anime-info">
            <h3>${anime.title}</h3>
            <p>${anime.genre} • ${anime.year}</p>
            <p>★ ${anime.rating}</p>
          </div>
        </a>
      </article>
    `).join("");
  }

  if (resultCount) {
    resultCount.textContent = `${data.length} anime ditemukan`;
  }
}

function filterAnime() {
  const keyword = searchInput.value.toLowerCase().trim();
  const selectedGenre = genreFilter.value;

  const filtered = animeData.filter(anime => {
    const matchesTitle = anime.title.toLowerCase().includes(keyword);
    const matchesGenre =
      selectedGenre === "all" || anime.genre === selectedGenre;

    return matchesTitle && matchesGenre;
  });

  displayAnime(filtered);
}

if (searchInput) {
  searchInput.addEventListener("input", filterAnime);
}

if (genreFilter) {
  genreFilter.addEventListener("change", filterAnime);
}

displayAnime(animeData);
