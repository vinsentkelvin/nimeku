// Data Anime
const animeList = [
  {
    title: "Solo Leveling",
    genre: "Action, Fantasy",
    rating: "4.8 ★",
    desc: "Sung Jin-Woo naik level tanpa batas.",
    img: "https://picsum.photos/id/237/400/600.jpg",
    link: "https://www.crunchyroll.com/series/GH7H03Q20/solo-leveling"
  },
  {
    title: "Demon Slayer",
    genre: "Action, Adventure",
    rating: "4.9 ★",
    desc: "Tanjiro melawan iblis untuk menyelamatkan adiknya.",
    img: "https://picsum.photos/id/240/400/600.jpg",
    link: "https://www.crunchyroll.com/series/GY5903R0R/demon-slayer-kimetsu-no-yaiba"
  },
  {
    title: "Attack on Titan",
    genre: "Action, Drama",
    rating: "4.8 ★",
    desc: "Manusia bertahan dari serangan raksasa.",
    img: "https://picsum.photos/id/239/400/600.jpg",
    link: "https://www.crunchyroll.com/series/GY8VEQ95EY/attack-on-titan"
  },
  {
    title: "Frieren",
    genre: "Adventure, Drama",
    rating: "4.9 ★",
    desc: "Perjalanan elf memahami arti kehidupan.",
    img: "https://picsum.photos/id/241/400/600.jpg",
    link: "https://www.crunchyroll.com/series/GG5H5XQ3D/frieren-beyond-journeys-end"
  },
  {
    title: "One Piece",
    genre: "Adventure, Comedy",
    rating: "4.7 ★",
    desc: "Luffy mencari harta legendaris One Piece.",
    img: "https://picsum.photos/id/242/400/600.jpg",
    link: "https://www.crunchyroll.com/series/GY9X03R9R/one-piece"
  },
  {
    title: "Jujutsu Kaisen",
    genre: "Action, Fantasy",
    rating: "4.8 ★",
    desc: "Yuji melawan kutukan yang mengancam dunia.",
    img: "https://picsum.photos/id/243/400/600.jpg",
    link: "https://www.crunchyroll.com/series/GEXH3WX0R/jujutsu-kaisen"
  },
  {
    title: "Spy x Family",
    genre: "Comedy, Action",
    rating: "4.8 ★",
    desc: "Mata-mata dan keluarga palsu yang seru.",
    img: "https://picsum.photos/id/244/400/600.jpg",
    link: "https://www.crunchyroll.com/series/G9X03R9S9/spy-x-family"
  },
  {
    title: "Your Name",
    genre: "Romance, Fantasy",
    rating: "4.9 ★",
    desc: "Dua jiwa yang saling bertukar tubuh.",
    img: "https://picsum.photos/id/245/400/600.jpg",
    link: "https://www.crunchyroll.com/series/GG8803Q00/your-name"
  },
  {
    title: "Violet Evergarden",
    genre: "Drama, Fantasy",
    rating: "4.9 ★",
    desc: "Belajar memahami makna kata-kata.",
    img: "https://picsum.photos/id/246/400/600.jpg",
    link: "https://www.crunchyroll.com/series/GK9X03R0V/violet-evergarden"
  }
];

// Tampilkan daftar anime
function tampilkanSemua() {
  const wadah = document.getElementById('anime-list');
  if (!wadah) return; // Berhenti kalau elemen nggak ketemu
  
  wadah.innerHTML = '';
  
  animeList.forEach(anime => {
    const kartu = document.createElement('div');
    kartu.className = 'anime-card';
    kartu.innerHTML = `
      <a href="${anime.link}" target="_blank">
        <img src="${anime.img}" alt="${anime.title}">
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

// Jalankan saat halaman siap
document.addEventListener('DOMContentLoaded', tampilkanSemua);

// Filter genre
const pilihGenre = document.getElementById('genre-filter');
if (pilihGenre) {
  pilihGenre.addEventListener('change', function() {
    const nilai = this.value;
    const wadah = document.getElementById('anime-list');
    wadah.innerHTML = '';
    
    let hasil = animeList;
    if (nilai !== 'all') {
      hasil = animeList.filter(a => a.genre.includes(nilai));
    }
    
    hasil.forEach(anime => {
      const kartu = document.createElement('div');
      kartu.className = 'anime-card';
      kartu.innerHTML = `
        <a href="${anime.link}" target="_blank">
          <img src="${anime.img}" alt="${anime.title}">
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
}

// Pencarian
const kotakCari = document.getElementById('search-anime');
if (kotakCari) {
  kotakCari.addEventListener('input', function() {
    const kata = this.value.toLowerCase();
    const wadah = document.getElementById('anime-list');
    wadah.innerHTML = '';
    
    let hasil = animeList;
    if (kata !== '') {
      hasil = animeList.filter(a => 
        a.title.toLowerCase().includes(kata) || 
        a.genre.toLowerCase().includes(kata)
      );
    }
    
    hasil.forEach(anime => {
      const kartu = document.createElement('div');
      kartu.className = 'anime-card';
      kartu.innerHTML = `
        <a href="${anime.link}" target="_blank">
          <img src="${anime.img}" alt="${anime.title}">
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
}

// Langsung tampilkan
tampilkanSemua();
