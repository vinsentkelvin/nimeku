const animeList = [
  {
    title: "Solo Leveling",
    genre: "Action, Fantasy",
    rating: "4.8 ★",
    desc: "Sung Jin-Woo, hunter terlemah, mendapat kemampuan naik level tanpa batas.",
    img: "https://images.unsplash.com/photo-1560972550-aba3455b5564?w=400&h=600&fit=crop",
    link: "https://www.crunchyroll.com/series/GH7H03Q20/solo-leveling"
  },
  {
    title: "Demon Slayer",
    genre: "Action, Adventure",
    rating: "4.9 ★",
    desc: "Tanjiro berjuang melawan iblis untuk menyembuhkan adiknya.",
    img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
    link: "https://www.crunchyroll.com/series/GY5903R0R/demon-slayer-kimetsu-no-yaiba"
  },
  {
    title: "Attack on Titan",
    genre: "Action, Drama",
    rating: "4.8 ★",
    desc: "Manusia bertahan hidup dari serangan raksasa misterius.",
    img: "https://images.unsplash.com/photo-1518161562075-ae951f078439?w=400&h=600&fit=crop",
    link: "https://www.crunchyroll.com/series/GY8VEQ95EY/attack-on-titan"
  },
  {
    title: "Frieren",
    genre: "Adventure, Drama",
    rating: "4.9 ★",
    desc: "Perjalanan seorang elf memahami arti kehidupan.",
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=600&fit=crop",
    link: "https://www.crunchyroll.com/series/GG5H5XQ3D/frieren-beyond-journeys-end"
  },
  {
    title: "One Piece",
    genre: "Adventure, Comedy",
    rating: "4.7 ★",
    desc: "Luffy dan kru mencari harta legendaris, One Piece.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=600&fit=crop",
    link: "https://www.crunchyroll.com/series/GY9X03R9R/one-piece"
  },
  {
    title: "Jujutsu Kaisen",
    genre: "Action, Fantasy",
    rating: "4.8 ★",
    desc: "Yuji melawan kutukan yang mengancam dunia.",
    img: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=400&h=600&fit=crop",
    link: "https://www.crunchyroll.com/series/GEXH3WX0R/jujutsu-kaisen"
  },
  {
    title: "Spy x Family",
    genre: "Comedy, Action",
    rating: "4.8 ★",
    desc: "Mata-mata membuat keluarga palsu untuk misi rahasia.",
    img: "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=400&h=600&fit=crop",
    link: "https://www.crunchyroll.com/series/G9X03R9S9/spy-x-family"
  },
  {
    title: "Your Name",
    genre: "Romance, Fantasy",
    rating: "4.9 ★",
    desc: "Dua jiwa yang saling terhubung di mimpi.",
    img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=600&fit=crop",
    link: "https://www.crunchyroll.com/series/GG8803Q00/your-name"
  },
  {
    title: "Violet Evergarden",
    genre: "Drama, Fantasy",
    rating: "4.9 ★",
    desc: "Belajar memahami arti kata-kata dan perasaan.",
    img: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=600&fit=crop",
    link: "https://www.crunchyroll.com/series/GK9X03R0V/violet-evergarden"
  }
];

function tampilkanSemua() {
  const wadah = document.getElementById('anime-list');
  if (!wadah) return;
  wadah.innerHTML = '';
  
  animeList.forEach(anime => {
    const kartu = document.createElement('div');
    kartu.className = 'anime-card';
    kartu.innerHTML = `
      <a href="${anime.link}" target="_blank" rel="noopener">
        <img src="${anime.img}" alt="${anime.title}" loading="lazy">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color:#a5b4fc; font-size:0.85rem;">${anime.genre}</p>
          <p>${anime.desc}</p>
          <p style="margin-top:8px; font-weight:bold;">${anime.rating}</p>
        </div>
      </a>
    `;
    wadah.appendChild(kartu);
  });
  
  document.getElementById('result-count').textContent = animeList.length + ' anime ditemukan';
}

document.addEventListener('DOMContentLoaded', tampilkanSemua);

document.getElementById('genre-filter').addEventListener('change', function() {
  const nilai = this.value;
  const wadah = document.getElementById('anime-list');
  wadah.innerHTML = '';
  
  let hasil = nilai === 'all' ? animeList : animeList.filter(a => a.genre.includes(nilai));
  
  hasil.forEach(anime => {
    const kartu = document.createElement('div');
    kartu.className = 'anime-card';
    kartu.innerHTML = `
      <a href="${anime.link}" target="_blank" rel="noopener">
        <img src="${anime.img}" alt="${anime.title}" loading="lazy">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color:#a5b4fc; font-size:0.85rem;">${anime.genre}</p>
          <p>${anime.desc}</p>
          <p style="margin-top:8px; font-weight:bold;">${anime.rating}</p>
        </div>
      </a>
    `;
    wadah.appendChild(kartu);
  });
  
  document.getElementById('result-count').textContent = hasil.length + ' anime ditemukan';
});

document.getElementById('search-anime').addEventListener('input', function() {
  const kata = this.value.toLowerCase().trim();
  const wadah = document.getElementById('anime-list');
  wadah.innerHTML = '';
  
  let hasil = kata === '' ? animeList : animeList.filter(a => 
    a.title.toLowerCase().includes(kata) || a.genre.toLowerCase().includes(kata)
  );
  
  hasil.forEach(anime => {
    const kartu = document.createElement('div');
    kartu.className = 'anime-card';
    kartu.innerHTML = `
      <a href="${anime.link}" target="_blank" rel="noopener">
        <img src="${anime.img}" alt="${anime.title}" loading="lazy">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color:#a5b4fc; font-size:0.85rem;">${anime.genre}</p>
          <p>${anime.desc}</p>
          <p style="margin-top:8px; font-weight:bold;">${anime.rating}</p>
        </div>
      </a>
    `;
    wadah.appendChild(kartu);
  });
  
  document.getElementById('result-count').textContent = hasil.length + ' anime ditemukan';
});

tampilkanSemua();
