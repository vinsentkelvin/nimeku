// ==================================================
// DATA ANIME
// ==================================================
const animeList = [
  {
    id: 1,
    titleJp: "Spy x Family",
    titleId: "Spy x Family",
    genre: ["Komedi", "Aksi", "Romansa"],
    status: "Selesai",
    tahun: "2022",
    durasi: "24 min",
    tipe: "TV Series",
    totalEpisode: "12 Episode",
    rating: "8.5",
    sumber: "Muse Indonesia",
    img: "https://cdn.myanimelist.net/images/anime/1441/122795l.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Spy%20x%20Family",
    episodes: [
      { ep: 1, title: "Episode 1", link: "https://www.youtube.com/watch?v=ftYlLDRjh38" },
      { ep: 2, title: "Episode 2", link: "https://www.youtube.com/watch?v=wOHVFHTYoSA" },
      { ep: 3, title: "Episode 3", link: "https://www.youtube.com/watch?v=piq46ZRYSwk" },
      { ep: 4, title: "Episode 4", link: "https://www.youtube.com/watch?v=dyBIJmbhINU" },
      { ep: 5, title: "Episode 5", link: "https://www.youtube.com/watch?v=Ag03fRl0_qg" },
      { ep: 6, title: "Episode 6", link: "https://www.youtube.com/watch?v=y__zYZx2Xok" },
      { ep: 7, title: "Episode 7", link: "https://www.youtube.com/watch?v=xcyESTuawZg" },
      { ep: 8, title: "Episode 8", link: "https://www.youtube.com/watch?v=2gTJc18NZLI" },
      { ep: 9, title: "Episode 9", link: "https://www.youtube.com/watch?v=kCjxVtkSa20" },
      { ep: 10, title: "Episode 10", link: "https://www.youtube.com/watch?v=KdCVoJcJiG4" },
      { ep: 11, title: "Episode 11", link: "https://www.youtube.com/watch?v=w4QpayF4Oxc" },
      { ep: 12, title: "Episode 12", link: "https://www.youtube.com/watch?v=Je4x1zHRd3o" }
    ],
    desc: "Seorang mata-mata bernama Twilight harus membentuk keluarga palsu untuk menjalankan misi rahasia perdamaian negara. Istrinya ternyata pembunuh bayaran, dan anak angkatnya bisa membaca pikiran. Sebuah kisah hangat penuh komedi dan aksi."
  },
  {
    id: 2,
    titleJp: "Classroom of the Elite",
    titleId: "Classroom of the Elite",
    genre: ["Drama", "Sekolah", "Psikologis"],
    status: "Selesai",
    tahun: "2017",
    durasi: "24 min",
    tipe: "TV Series",
    totalEpisode: "12 Episode",
    rating: "8.4",
    sumber: "Lembu Indonesia",
    img: "https://cdn.myanimelist.net/images/anime/10/83845l.jpg",
    channel: "",
    episodes: [
      { ep: 1, title: "Episode 1", link: "" },
      { ep: 2, title: "Episode 2", link: "" },
      { ep: 3, title: "Episode 3", link: "" },
      { ep: 4, title: "Episode 4", link: "" },
      { ep: 5, title: "Episode 5", link: "" },
      { ep: 6, title: "Episode 6", link: "" },
      { ep: 7, title: "Episode 7", link: "" },
      { ep: 8, title: "Episode 8", link: "" },
      { ep: 9, title: "Episode 9", link: "" },
      { ep: 10, title: "Episode 10", link: "" },
      { ep: 11, title: "Episode 11", link: "" },
      { ep: 12, title: "Episode 12", link: "" }
    ],
    desc: "Sekolah Menengah Tokyo Koudou — tempat siswa terbaik berkumpul. Tapi di Kelas D, tempat siswa dengan nilai terburuk ditempatkan, ada satu siswa istimewa: Ayanokouji Kiyotaka. Dia diam-diam memanipulasi segalanya untuk bertahan hidup dan naik ke puncak tanpa terlihat."
  }
];

// ==================================================
// VARIABEL GLOBAL
// ==================================================
let filterGenre = 'all';

// ==================================================
// FUNGSI BANTUAN: AMBIL SEMUA ELEMEN HALAMAN
// ==================================================
function getPageElements() {
  return {
    bannerSection: document.querySelector('.banner-section'),
    animeSection: document.querySelector('.anime-section'),
    sidebar: document.querySelector('.sidebar'),
    mainLayout: document.querySelector('.main-layout'),
    sectionHeading: document.getElementById('section-heading'),
    genreFilters: document.querySelector('.genre-filters'),
    resultCount: document.getElementById('result-count')
  };
}

// ==================================================
// TAMPILKAN DAFTAR ANIME DI BERANDA
// ==================================================
function renderAnimeList(list) {
  const el = getPageElements();
  if (!el.animeSection) return;
  
  el.animeSection.innerHTML = '';

  list.forEach(anime => {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.innerHTML = `
      <span class="rating-badge">⭐ ${anime.rating}</span>
      <span class="ep-badge">${anime.totalEpisode.replace(' Episode', '')}</span>
      <span class="sub-badge">SUB INDO</span>
      <img src="${anime.img}" alt="${anime.titleJp}" loading="lazy">
      <h3>${anime.titleJp}</h3>
      <p>${anime.tipe} • ${anime.tahun}</p>
    `;
    card.addEventListener('click', () => openAnimeDetail(anime));
    el.animeSection.appendChild(card);
  });

  if (el.resultCount) {
    el.resultCount.textContent = `${list.length} anime ditemukan`;
  }
}

// ==================================================
// BUKA HALAMAN DETAIL ANIME
// ==================================================
function openAnimeDetail(anime) {
  const el = getPageElements();

  // Sembunyikan elemen beranda
  if (el.bannerSection) el.bannerSection.style.display = 'none';
  if (el.sidebar) el.sidebar.style.display = 'none';
  if (el.mainLayout) el.mainLayout.style.gridTemplateColumns = '1fr';
  if (el.sectionHeading) el.sectionHeading.style.display = 'none';
  if (el.genreFilters) el.genreFilters.style.display = 'none';

  // Tampilkan halaman detail
  el.animeSection.innerHTML = `
    <div class="detail-page">
      <button class="back-btn" id="backToHome">← Kembali ke Daftar</button>
      
      <div class="detail-wrapper">
        <div class="detail-image-col">
          <img src="${anime.img}" alt="${anime.titleJp}" class="detail-poster">
        </div>
        
        <div class="detail-info-col">
          <h1 class="detail-title">${anime.titleJp}</h1>
          
          <div class="detail-meta">
            <span>⭐ ${anime.rating}</span>
            <span>${anime.tipe}</span>
            <span>${anime.tahun}</span>
            <span>⏱️ ${anime.durasi}</span>
          </div>
          
          <div class="detail-genres">
            ${anime.genre.map(g => `<span class="genre-tag">${g}</span>`).join('')}
          </div>
          
          <div class="detail-synopsis">
            <h3>Sinopsis</h3>
            <p>${anime.desc}</p>
          </div>
          
          ${anime.channel ? `
            <a href="${anime.channel}" target="_blank" class="channel-link">
              📺 Buka Channel ${anime.sumber}
            </a>` : ''
          }
        </div>
      </div>
      
      <div class="episodes-area">
        <h3>Daftar Episode</h3>
        <div class="episodes-grid">
          ${anime.episodes.map(ep => `
            <a href="${ep.link || '#'}" target="_blank" class="episode-link">
              <span class="ep-number">${ep.ep}</span>
              <span class="ep-name">${ep.title}</span>
              <span class="ep-icon">▶</span>
            </a>
          `).join('')}
        </div>
      </div>
      
      <p class="credit-note">Sumber video: ${anime.sumber} • Klik episode untuk menonton</p>
    </div>
  `;

  // Tombol kembali ke beranda
  document.getElementById('backToHome').addEventListener('click', backToHomepage);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================================================
// KEMBALI KE HALAMAN UTAMA
// ==================================================
function backToHomepage() {
  const el = getPageElements();

  // Tampilkan semua elemen beranda kembali
  if (el.bannerSection) el.bannerSection.style.display = 'block';
  if (el.sidebar) el.sidebar.style.display = 'block';
  if (el.mainLayout) el.mainLayout.style.gridTemplateColumns = '1fr 320px';
  if (el.sectionHeading) el.sectionHeading.style.display = 'block';
  if (el.genreFilters) el.genreFilters.style.display = 'flex';

  // Muat ulang konten beranda
  renderAnimeList(getFilteredAnime());
  renderSidebarContent();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================================================
// AMBIL DAFTAR ANIME SESUAI FILTER
// ==================================================
function getFilteredAnime() {
  if (filterGenre === 'all') return animeList;
  return animeList.filter(anime => anime.genre.includes(filterGenre));
}

// ==================================================
// TAMPILKAN SIDEBAR: UPDATE TERBARU & TERBAIK
// ==================================================
function renderSidebarContent() {
  const updateBox = document.getElementById('update-terbaru');
  const topBox = document.getElementById('top-rated');

  // Update Terbaru
  if (updateBox) {
    updateBox.innerHTML = animeList.map(anime => `
      <div class="update-item" data-id="${anime.id}">
        <img src="${anime.img}" alt="${anime.titleJp}" loading="lazy">
        <div class="update-info">
          <h4>${anime.titleJp}</h4>
          <p>${anime.totalEpisode} • Baru diperbarui</p>
        </div>
      </div>
    `).join('');

    updateBox.querySelectorAll('.update-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = parseInt(item.getAttribute('data-id'));
        openAnimeDetail(animeList.find(a => a.id === id));
      });
    });
  }

  // Skor Tertinggi
  if (topBox) {
    const sortedByRating = [...animeList].sort((a, b) => 
      parseFloat(b.rating) - parseFloat(a.rating)
    );

    topBox.innerHTML = sortedByRating.map((anime, index) => `
      <div class="top-item" data-id="${anime.id}">
        <span class="rank-number">${index + 1}</span>
        <img src="${anime.img}" alt="${anime.titleJp}" loading="lazy">
        <div class="top-info">
          <h4>${anime.titleJp}</h4>
          <p>${anime.tipe} • ${anime.tahun}</p>
          <p class="top-score">⭐ ${anime.rating}</p>
        </div>
      </div>
    `).join('');

    topBox.querySelectorAll('.top-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = parseInt(item.getAttribute('data-id'));
        openAnimeDetail(animeList.find(a => a.id === id));
      });
    });
  }
}

// ==================================================
// INISIALISASI SAAT HALAMAN PERTAMA DIBUKA
// ==================================================
document.addEventListener('DOMContentLoaded', () => {
  // Tampilkan konten awal
  renderAnimeList(animeList);
  renderSidebarContent();

  // Filter genre
  document.querySelectorAll('.genre-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('.genre-tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      filterGenre = tag.getAttribute('data-genre');
      renderAnimeList(getFilteredAnime());
    });
  });

  // Pencarian anime
  const searchBox = document.getElementById('search-anime');
  if (searchBox) {
    searchBox.addEventListener('input', e => {
      const keyword = e.target.value.toLowerCase().trim();
      let result = animeList;
      
      if (keyword) {
        result = animeList.filter(anime =>
          anime.titleJp.toLowerCase().includes(keyword) ||
          anime.titleId.toLowerCase().includes(keyword)
        );
      }
      
      renderAnimeList(result);
    });
  }

  // Tombol di banner buka Spy x Family
  document.getElementById('banner-watch')?.addEventListener('click', () => {
    openAnimeDetail(animeList[0]);
  });
  document.getElementById('banner-detail')?.addEventListener('click', () => {
    openAnimeDetail(animeList[0]);
  });
});
