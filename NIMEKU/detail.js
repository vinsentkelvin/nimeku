
const animeData = {
  "solo-leveling": {
    title: "Solo Leveling",
    genre: "Action • Fantasy",
    description: "Ikuti perjalanan seorang hunter yang berusaha menjadi semakin kuat.",
    image: "https://placehold.co/400x550/151b2a/ffffff?text=Solo+Leveling",
    episodes: [
      { number: 1, youtubeId: "" },
      { number: 2, youtubeId: "" },
      { number: 3, youtubeId: "" }
    ]
  },

  "demon-slayer": {
    title: "Demon Slayer",
    genre: "Action • Adventure",
    description: "Petualangan Tanjiro menghadapi para iblis.",
    image: "https://placehold.co/400x550/151b2a/ffffff?text=Demon+Slayer",
    episodes: [
      { number: 1, youtubeId: "" },
      { number: 2, youtubeId: "" }
    ]
  },

  "frieren": {
    title: "Frieren",
    genre: "Adventure • Fantasy",
    description: "Perjalanan seorang penyihir elf.",
    image: "https://placehold.co/400x550/151b1a/ffffff?text=Frieren",
    episodes: [
      { number: 1, youtubeId: "" },
      { number: 2, youtubeId: "" }
    ]
  },

  "one-piece": {
    title: "One Piece",
    genre: "Adventure • Action",
    description: "Petualangan mencari harta karun legendaris.",
    image: "https://placehold.co/400x550/151b2a/ffffff?text=One+Piece",
    episodes: [
      { number: 1, youtubeId: "" },
      { number: 2, youtubeId: "" }
    ]
  },

  "jujutsu-kaisen": {
    title: "Jujutsu Kaisen",
    genre: "Action • Supernatural",
    description: "Pertarungan melawan kutukan.",
    image: "https://placehold.co/400x550/151b2a/ffffff?text=Jujutsu+Kaisen",
    episodes: [
      { number: 1, youtubeId: "" },
      { number: 2, youtubeId: "" }
    ]
  }
};

const params = new URLSearchParams(window.location.search);
const animeId = params.get("id");
const anime = animeData[animeId];

const detail = document.getElementById("anime-detail");
const episodeList = document.getElementById("episode-list");
const player = document.getElementById("video-player");

if (!anime) {
  detail.innerHTML = "<h2>Anime tidak ditemukan</h2>";
  episodeList.innerHTML = "";
} else {
  document.title = anime.title + " - Nimeku";

  detail.innerHTML = `
    <div class="detail-content">
      <img src="${anime.image}" alt="${anime.title}">
      <div>
        <p class="tagline">NIMEKU ANIME</p>
        <h1>${anime.title}</h1>
        <p>${anime.genre}</p>
        <p class="description">${anime.description}</p>
      </div>
    </div>
  `;

  episodeList.innerHTML = anime.episodes.map(ep => `
    <button class="episode-button"
      data-number="${ep.number}">
      Episode ${ep.number}
    </button>
  `).join("");

  episodeList.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      const number = Number(button.dataset.number);
      const episode = anime.episodes.find(
        ep => ep.number === number
      );

      document.getElementById("player-title").textContent =
        anime.title + " — Episode " + number;

      if (episode.youtubeId &&
          /^[a-zA-Z0-9_-]{11}$/.test(episode.youtubeId)) {
        player.innerHTML = `
          <iframe
            src="https://www.youtube-nocookie.com/embed/${episode.youtubeId}"
            title="Pemutar video resmi"
            allowfullscreen
            loading="lazy">
          </iframe>
        `;
      } else {
        player.innerHTML = `
          <p>Sumber video resmi untuk episode ini belum ditambahkan.</p>
        `;
      }
    });
  });
}
