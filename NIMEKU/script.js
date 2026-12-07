// ✅ DAFTAR ANIME — Tinggal tambah di bawah kalau ada yang baru!
const animeList = [
  {
    title: "Solo Leveling",
    genre: "Action, Fantasy",
    rating: "4.8 ★",
    desc: "Sung Jin-Woo, hunter terlemah, mendapat kemampuan naik level tanpa batas.",
    img: "images/solo-leveling.jpg",
    link: "https://www.youtube.com/@MuseIndonesia/search?query=Solo%20Leveling"
  },
  {
    title: "Demon Slayer",
    genre: "Action, Adventure",
    rating: "4.9 ★",
    desc: "Tanjiro berjuang melawan iblis untuk menyembuhkan adiknya.",
    img: "images/demon-slayer.jpg",
    link: "https://www.youtube.com/@MuseIndonesia/search?query=Demon%20Slayer"
  },
  {
    title: "Attack on Titan",
    genre: "Action, Drama",
    rating: "4.8 ★",
    desc: "Manusia bertahan hidup dari ancaman raksasa misterius.",
    img: "images/attack-on-titan.jpg",
    link: "https://www.youtube.com/@MuseIndonesia/search?query=Attack%20on%20Titan"
  },
  {
    title: "Frieren",
    genre: "Adventure, Drama",
    rating: "4.9 ★",
    desc: "Perjalanan seorang elf memahami arti waktu dan kehidupan.",
    img: "images/frieren.jpg",
    link: "https://www.youtube.com/@MuseIndonesia/search?query=Frieren"
  },
  {
    title: "One Piece",
    genre: "Adventure, Comedy",
    rating: "4.7 ★",
    desc: "Petualangan Luffy mencari harta legendaris One Piece.",
    img: "images/one-piece.jpg",
    link: "https://www.youtube.com/@MuseIndonesia/search?query=One%20Piece"
  },
  {
    title: "Jujutsu Kaisen",
    genre: "Action, Fantasy",
    rating: "4.8 ★",
    desc: "Yuji Itadori melawan kutukan yang mengancam dunia.",
    img: "images/jujutsu-kaisen.jpg",
    link: "https://www.youtube.com/@MuseIndonesia/search?query=Jujutsu%20Kaisen"
  },
  {
    title: "Spy x Family",
    genre: "Comedy, Action",
    rating: "4.8 ★",
    desc: "Mata-mata membuat keluarga palsu yang penuh kejutan.",
    img: "images/spy-x-family.jpg",
    link: "https://www.youtube.com/@MuseIndonesia/search?query=Spy%20x%20Family"
  },
  {
    title: "Your Name",
    genre: "Romance, Fantasy",
    rating: "4.9 ★",
    desc: "Dua jiwa yang belum pernah bertemu saling bertukar tubuh.",
    img: "images/your-name.jpg",
    link: "https://www.youtube.com/@MuseIndonesia/search?query=Your%20Name"
  },
  {
    title: "Violet Evergarden",
    genre: "Drama, Slice of Life",
    rating: "4.9 ★",
    desc: "Seorang mantan prajurit belajar memahami arti cinta dan perasaan.",
    img: "images/violet-evergarden.jpg",
    link: "https://www.youtube.com/@MuseIndonesia/search?query=Violet%20Evergarden"
  }
];

// === JANGAN UBAH DI BAWAH INI ===

function tampilkanSemua() {
  const wadah = document.getElementById('anime-list');
  if (!wadah) return;
  wadah.innerHTML = '';
  
  animeList.forEach(anime => {
    const kartu = document.createElement('div');
    kartu.className = 'anime-card';
    kartu.innerHTML = `
      <a href="${anime.link}" target="_blank" rel="noopener">
        <img src="${anime.img}" alt="${anime.title}" loading="lazy" onerror="this.src='https://picsum.photos/400/560'">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color:#a5b4fc; font-size:0.85rem;">${anime.genre}</p>
          <p>${anime.desc}</p>
          <p style="margin-top:8px; font-weight:bold;">${anime.rating}</p>
          <p style="color:#34d399; font-size:0.8rem; margin-top:4px;">▶ Tonton di Muse Indonesia</p>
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
        <img src="${anime.img}" alt="${anime.title}" loading="lazy" onerror="this.src='https://picsum.photos/400/560'">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color:#a5b4fc; font-size:0.85rem;">${anime.genre}</p>
          <p>${anime.desc}</p>
          <p style="margin-top:8px; font-weight:bold;">${anime.rating}</p>
          <p style="color:#34d399; font-size:0.8rem; margin-top:4px;">▶ Tonton di Muse Indonesia</p>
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
        <img src="${anime.img}" alt="${anime.title}" loading="lazy" onerror="this.src='https://picsum.photos/400/560'">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color:#a5b4fc; font-size:0.85rem;">${anime.genre}</p>
          <p>${anime.desc}</p>
          <p style="margin-top:8px; font-weight:bold;">${anime.rating}</p>
          <p style="color:#34d399; font-size:0.8rem; margin-top:4px;">▶ Tonton di Muse Indonesia</p>
        </div>
      </a>
    `;
    wadah.appendChild(kartu);
  });
  
  document.getElementById('result-count').textContent = hasil.length + ' anime ditemukan';
});

tampilkanSemua();
