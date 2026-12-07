// Data Anime dengan poster yang relevan
const animeList = [
  {
    title: "Solo Leveling",
    genre: "Action, Fantasy",
    rating: "4.8 ★",
    desc: "Sung Jin-Woo, hunter terlemah, mendapat kemampuan naik level tanpa batas.",
    img: "https://i.imgur.com/6QZ8X3W.jpg",
    link: "https://www.crunchyroll.com/series/GH7H03Q20/solo-leveling"
  },
  {
    title: "Demon Slayer",
    genre: "Action, Adventure",
    rating: "4.9 ★",
    desc: "Tanjiro berjuang melawan iblis untuk menyembuhkan adiknya.",
    img: "https://i.imgur.com/kC9z7L9.jpg",
    link: "https://www.crunchyroll.com/series/GY5903R0R/demon-slayer-kimetsu-no-yaiba"
  },
  {
    title: "Attack on Titan",
    genre: "Action, Drama",
    rating: "4.8 ★",
    desc: "Manusia bertahan hidup dari ancaman raksasa misterius.",
    img: "https://i.imgur.com/8sNx2Q9.jpg",
    link: "https://www.crunchyroll.com/series/GY8VEQ95EY/attack-on-titan"
  },
  {
    title: "Frieren",
    genre: "Adventure, Drama",
    rating: "4.9 ★",
    desc: "Perjalanan seorang elf memahami arti waktu dan kehidupan.",
    img: "https://i.imgur.com/dB7gF9A.jpg",
    link: "https://www.crunchyroll.com/series/GG5H5XQ3D/frieren-beyond-journeys-end"
  },
  {
    title: "One Piece",
    genre: "Adventure, Comedy",
    rating: "4.7 ★",
    desc: "Petualangan Luffy dan kru mencari harta legendaris One Piece.",
    img: "https://i.imgur.com/9tG6h0M.jpg",
    link: "https://www.crunchyroll.com/series/GY9X03R9R/one-piece"
  },
  {
    title: "Jujutsu Kaisen",
    genre: "Action, Fantasy",
    rating: "4.8 ★",
    desc: "Yuji Itadori melawan kutukan yang mengancam dunia.",
    img: "https://i.imgur.com/4eR2dX1.jpg",
    link: "https://www.crunchyroll.com/series/GEXH3WX0R/jujutsu-kaisen"
  },
  {
    title: "Spy x Family",
    genre: "Comedy, Action",
    rating: "4.8 ★",
    desc: "Mata-mata membuat keluarga palsu, tapi semua punya rahasia.",
    img: "https://i.imgur.com/7wQ1Y3b.jpg",
    link: "https://www.crunchyroll.com/series/G9X03R9S9/spy-x-family"
  },
  {
    title: "Your Name",
    genre: "Romance, Fantasy",
    rating: "4.9 ★",
    desc: "Dua orang yang belum pernah bertemu saling bertukar tubuh.",
    img: "https://i.imgur.com/5sT7Z1c.jpg",
    link: "https://www.crunchyroll.com/series/GG8803Q00/your-name"
  },
  {
    title: "Violet Evergarden",
    genre: "Drama, Slice of Life",
    rating: "4.9 ★",
    desc: "Seorang mantan prajurit belajar arti kata 'cinta'.",
    img: "https://i.imgur.com/3xV8Y4e.jpg",
    link: "https://www.crunchyroll.com/series/GK9X03R0V/violet-evergarden"
  }
];

// Tampilkan daftar anime
function renderAnime() {
  const container = document.getElementById('anime-list');
  if (!container) return;
  container.innerHTML = '';
  
  animeList.forEach(anime => {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.innerHTML = `
      <a href="${anime.link}" target="_blank" rel="noopener">
        <img src="${anime.img}" alt="${anime.title}" loading="lazy">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color: #a5b4fc; font-size: 0.85rem; margin: 4px 0;">${anime.genre}</p>
          <p>${anime.desc}</p>
          <p style="margin-top: 8px; font-weight: bold;">${anime.rating}</p>
        </div>
      </a>
    `;
    container.appendChild(card);
  });
  
  document.getElementById('result-count').textContent = `${animeList.length} anime ditemukan`;
}

// Filter genre
document.getElementById('genre-filter').addEventListener('change', function() {
  const value = this.value;
  const container = document.getElementById('anime-list');
  container.innerHTML = '';
  
  let filtered = value === 'all' ? animeList : animeList.filter(a => a.genre.includes(value));
  
  filtered.forEach(anime => {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.innerHTML = `
      <a href="${anime.link}" target="_blank" rel="noopener">
        <img src="${anime.img}" alt="${anime.title}" loading="lazy">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color: #a5b4fc; font-size: 0.85rem; margin: 4px 0;">${anime.genre}</p>
          <p>${anime.desc}</p>
          <p style="margin-top: 8px; font-weight: bold;">${anime.rating}</p>
        </div>
      </a>
    `;
    container.appendChild(card);
  });
  
  document.getElementById('result-count').textContent = `${filtered.length} anime ditemukan`;
});

// Pencarian
document.getElementById('search-anime').addEventListener('input', function() {
  const keyword = this.value.toLowerCase().trim();
  const container = document.getElementById('anime-list');
  container.innerHTML = '';
  
  let filtered = keyword === '' 
    ? animeList 
    : animeList.filter(a => 
        a.title.toLowerCase().includes(keyword) || 
        a.genre.toLowerCase().includes(keyword)
      );
  
  filtered.forEach(anime => {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.innerHTML = `
      <a href="${anime.link}" target="_blank" rel="noopener">
        <img src="${anime.img}" alt="${anime.title}" loading="lazy">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color: #a5b4fc; font-size: 0.85rem; margin: 4px 0;">${anime.genre}</p>
          <p>${anime.desc}</p>
          <p style="margin-top: 8px; font-weight: bold;">${anime.rating}</p>
        </div>
      </a>
    `;
    container.appendChild(card);
  });
  
  document.getElementById('result-count').textContent = `${filtered.length} anime ditemukan`;
});

// Jalankan saat halaman siap
document.addEventListener('DOMContentLoaded', renderAnime);
