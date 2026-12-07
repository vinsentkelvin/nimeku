const animeList = [
  {
    id: 1,
    title: "Solo Leveling",
    genre: "Action, Fantasy",
    rating: "4.8 ★",
    description: "Sung Jin-Woo, hunter terlembut, mendapat kemampuan unik untuk naik level tanpa batas.",
    image: "https://upload.wikimedia.org/wikipedia/en/7/71/Solo_Leveling_key_visual.jpg",
    link: "https://www.crunchyroll.com/series/GH7H03Q20/solo-leveling"
  },
  {
    id: 2,
    title: "Demon Slayer",
    genre: "Action, Adventure",
    rating: "4.9 ★",
    description: "Tanjiro Kamado berjuang melawan iblis untuk menyembuhkan adiknya yang berubah menjadi iblis.",
    image: "https://upload.wikimedia.org/wikipedia/en/0/0b/Demon_Slayer_Kimetsu_no_Yaiba_logo.jpg",
    link: "https://www.crunchyroll.com/series/GY5903R0R/demon-slayer-kimetsu-no-yaiba"
  },
  {
    id: 3,
    title: "Attack on Titan",
    genre: "Action, Drama",
    rating: "4.8 ★",
    description: "Manusia bertahan hidup dari serangan raksasa misterius yang memakan manusia.",
    image: "https://upload.wikimedia.org/wikipedia/en/d/d5/Shingeki_no_Kyojin.png",
    link: "https://www.crunchyroll.com/series/GY8VEQ95EY/attack-on-titan"
  },
  {
    id: 4,
    title: "Frieren",
    genre: "Adventure, Drama",
    rating: "4.9 ★",
    description: "Perjalanan seorang elf penyihir memahami arti kehidupan setelah mengalahkan Raja Iblis.",
    image: "https://upload.wikimedia.org/wikipedia/en/0/0b/Frieren_Beyond_Journey%27s_End_key_visual.jpg",
    link: "https://www.crunchyroll.com/series/GG5H5XQ3D/frieren-beyond-journeys-end"
  },
  {
    id: 5,
    title: "One Piece",
    genre: "Adventure, Comedy",
    rating: "4.7 ★",
    description: "Monkey D. Luffy dan kru topi jerami mencari harta terlegendaris, One Piece.",
    image: "https://upload.wikimedia.org/wikipedia/en/9/90/One_Piece_Logo.png",
    link: "https://www.crunchyroll.com/series/GY9X03R9R/one-piece"
  },
  {
    id: 6,
    title: "Jujutsu Kaisen",
    genre: "Action, Fantasy",
    rating: "4.8 ★",
    description: "Itadori Yuji menelan jari kutukan dan terjun ke dunia jujutsu untuk melindungi orang lain.",
    image: "https://upload.wikimedia.org/wikipedia/en/4/46/Jujutsu_Kaisen_season_1_key_visual.jpg",
    link: "https://www.crunchyroll.com/series/GEXH3WX0R/jujutsu-kaisen"
  },
  {
    id: 7,
    title: "Spy x Family",
    genre: "Comedy, Action",
    rating: "4.8 ★",
    description: "Seorang mata-mata membuat keluarga palsu untuk misi rahasia, tapi ternyata isinya semua orang hebat.",
    image: "https://upload.wikimedia.org/wikipedia/en/8/82/Spy_x_Family_key_visual.jpg",
    link: "https://www.crunchyroll.com/series/G9X03R9S9/spy-x-family"
  },
  {
    id: 8,
    title: "Your Name",
    genre: "Romance, Fantasy",
    rating: "4.9 ★",
    description: "Dua orang yang belum pernah bertemu tiba-tiba saling bertukar tubuh dalam mimpi.",
    image: "https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.jpg",
    link: "https://www.crunchyroll.com/series/GG8803Q00/your-name"
  },
  {
    id: 9,
    title: "Violet Evergarden",
    genre: "Drama, Fantasy",
    rating: "4.9 ★",
    description: "Seorang mantan prajurit belajar memahami arti kata-kata dan emosi setelah perang berakhir.",
    image: "https://upload.wikimedia.org/wikipedia/en/7/7d/Violet_Evergarden_poster.jpg",
    link: "https://www.crunchyroll.com/series/GK9X03R0V/violet-evergarden"
  }
];

// Render daftar anime
function renderAnime(list) {
  const container = document.getElementById('anime-list');
  container.innerHTML = '';
  
  list.forEach(anime => {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.innerHTML = `
      <a href="${anime.link}" target="_blank" rel="noopener">
        <img src="${anime.image}" alt="${anime.title}" loading="lazy">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color: #a5b4fc; font-size: 0.85rem;">${anime.genre}</p>
          <p>${anime.description}</p>
          <p style="margin-top: 8px; font-weight: bold;">${anime.rating}</p>
        </div>
      </a>
    `;
    container.appendChild(card);
  });

  // Update jumlah
  document.getElementById('result-count').textContent = `${list.length} anime ditemukan`;
}

// Filter berdasarkan genre
document.getElementById('genre-filter').addEventListener('change', (e) => {
  const value = e.target.value;
  if (value === 'all') {
    renderAnime(animeList);
  } else {
    const filtered = animeList.filter(a => a.genre.includes(value));
    renderAnime(filtered);
  }
});

// Pencarian
document.getElementById('search-anime').addEventListener('input', (e) => {
  const keyword = e.target.value.toLowerCase().trim();
  const filtered = animeList.filter(a => 
    a.title.toLowerCase().includes(keyword) ||
    a.genre.toLowerCase().includes(keyword)
  );
  renderAnime(filtered);
});

// Tampilkan semua saat halaman dimuat
renderAnime(animeList);
