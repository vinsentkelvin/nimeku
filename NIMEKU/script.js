// DATA ANIME - HANYA 2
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
    desc: "Seorang mata-mata bernama Twilight harus membentuk keluarga palsu untuk menjalankan misi rahasia. Istrinya ternyata pembunuh, anaknya bisa baca pikiran. Sebuah komedi aksi yang menghangatkan hati."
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
    desc: "Di sekolah elit yang membagi siswa berdasarkan peringkat, Ayanokouji Kazuomi dari Kelas D menyembunyikan kemampuan aslinya. Di sini bukan kekuatan fisik yang diuji, melainkan kecerdasan dan strategi bertahan hidup."
  }
];

let filterGenre = 'all';

// SEMUA ELEMEN UTAMA
function getElements() {
  return {
    banner: document.querySelector('.banner-section'),
    animeListSection: document.querySelector('.anime-section'),
    sidebar: document.querySelector('.sidebar'),
    mainLayout: document.querySelector('.main-layout'),
    sectionHeading: document.getElementById('section-heading'),
    genreFilters: document.querySelector('.genre-filters'),
    resultCount: document.getElementById('result-count')
  };
}

// TAMPILKAN DAFTAR ANIME
function renderAnimeList(list) {
  const el = getElements();
  if (!el.animeListSection) return;
  
  el.animeListSection.innerHTML = '';

  list.forEach(anime => {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.innerHTML = `
      <span class="rating-badge">⭐ ${anime.rating}</span>
      <span class="ep-badge">${anime.totalEpisode.replace(' Episode', '')}</span>
      <span class="sub-badge">SUB INDO</span>
      <img src="${anime.img}" alt="${anime.titleJp}">
      <h3>${anime.titleJp}</h3>
      <p>${anime.tipe} • ${anime.tahun}</p>
    `;
    card.onclick = () => showDetail(anime);
    el.animeListSection.appendChild(card);
  });

  if (el.resultCount) el.resultCount.textContent = `${list.length} anime ditemukan`;
}

// TAMPILKAN DETAIL ANIME
function showDetail(anime) {
  const el = getElements();

  // SEMBUNYIKAN BANNER & SIDEBAR
  if (el.banner) el.banner.style.display = 'none';
  if (el.sidebar) el.sidebar.style.display = 'none';
  if (el.mainLayout) el.mainLayout.style.gridTemplateColumns = '1fr';
  if (el.sectionHeading) el.sectionHeading.style.display = 'none';
  if (el.genreFilters) el.genreFilters.style.display = 'none';

  // TAMPILKAN DETAIL SAJA
  el.animeListSection.innerHTML = `
    <div class="detail-page">
      <button class="back-button" id="backBtn">← Kembali ke Daftar</button>
      
      <div class="detail-container">
        <div class="detail-left">
          <img src="${anime.img}" alt="${anime.titleJp}" class="detail-poster">
        </div>
        
        <div class="detail-right">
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
          
          ${anime.channel ? `<a href="${anime.channel}" target="_blank" class="channel-link">📺 Buka Channel ${anime.sumber}</a>` : ''}
        </div>
      </div>
      
      <div class="episodes-section">
        <h3>Daftar Episode</h3>
        <div class="episodes-grid">
          ${anime.episodes.map(ep => `
            <a href="${ep.link || '#'}" target="_blank" class="episode-item">
              <span class="episode-num">${ep.ep}</span>
              <span class="episode-title">${ep.title}</span>
              <span class="episode-arrow">▶</span>
            </a>
          `).join('')}
        </div>
      </div>
      
      <p class="source-note">Semua video disediakan oleh ${anime.sumber}</p>
    </div>
  `;

  // TOMBOL KEMBALI
  document.getElementById('backBtn').onclick = goBackToHome;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// KEMBALI KE BERANDA
function goBackToHome() {
  const el = getElements();

  // TAMPILKAN SEMUA YANG DISEMBUNYIKAN
  if (el.banner) el.banner.style.display = 'block';
  if (el.sidebar) el.sidebar.style.display = 'block';
  if (el.mainLayout) el.mainLayout.style.gridTemplateColumns = '1fr 320px';
  if (el.sectionHeading) el.sectionHeading.style.display = 'block';
  if (el.genreFilters) el.genreFilters.style.display = 'flex';

  renderAnimeList(getFilteredList());
  renderSidebar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// FILTER GENRE
function getFilteredList() {
  if (filterGenre === 'all') return animeList;
  return animeList.filter(a => a.genre.includes(filterGenre));
}

// RENDER SIDEBAR
function renderSidebar() {
  const updateContainer = document.getElementById('update-terbaru');
  const topContainer = document.getElementById('top-rated');

  if (updateContainer) {
    updateContainer.innerHTML = animeList.map(a => `
      <div class="update-item" data-id="${a.id}">
        <img src="${a.img}" alt="${a.titleJp}">
        <div class="info">
          <h4>${a.titleJp}</h4>
          <p>${a.totalEpisode} • Baru diperbarui</p>
        </div>
      </div>
    `).join('');
    updateContainer.querySelectorAll('.update-item').forEach(item => {
      item.onclick = () => {
        const id = parseInt(item.dataset.id);
        showDetail(animeList.find(x => x.id === id));
      };
    });
  }

  if (topContainer) {
    const sorted = [...animeList].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    topContainer.innerHTML = sorted.map((a, i) => `
      <div class="top-item" data-id="${a.id}">
        <span class="num">${i + 1}</span>
        <img src="${a.img}" alt="${a.titleJp}">
        <div class="info">
          <h4>${a.titleJp}</h4>
          <p>${a.tipe} • ${a.tahun}</p>
          <p class="score">⭐ ${a.rating}</p>
        </div>
      </div>
    `).join('');
    topContainer.querySelectorAll('.top-item').forEach(item => {
      item.onclick = () => {
        const id = parseInt(item.dataset.id);
        showDetail(animeList.find(x => x.id === id));
      };
    });
  }
}

// INISIALISASI
document.addEventListener('DOMContentLoaded', () => {
  renderAnimeList(animeList);
  renderSidebar();

  // Filter genre
  document.querySelectorAll('.genre-tag').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.genre-tag').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterGenre = btn.dataset.genre;
      renderAnimeList(getFilteredList());
    };
  });

  // Pencarian
  const searchInput = document.getElementById('search-anime');
  if (searchInput) {
    searchInput.oninput = (e) => {
      const keyword = e.target.value.toLowerCase().trim();
      if (!keyword) {
        renderAnimeList(getFilteredList());
      } else {
        const result = animeList.filter(a =>
          a.titleJp.toLowerCase().includes(keyword) ||
          a.titleId.toLowerCase().includes(keyword)
        );
        renderAnimeList(result);
      }
    };
  }

  // Tombol banner buka Spy x Family
  document.getElementById('banner-watch')?.addEventListener('click', () => {
    showDetail(animeList[0]);
  });
  document.getElementById('banner-detail')?.addEventListener('click', () => {
    showDetail(animeList[0]);
  });
});
