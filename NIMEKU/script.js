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
    img: "https://i.imgur.com/Ka8Qj3L.jpg",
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
    img: "https://i.imgur.com/9ZbXQ6Y.jpg",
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

// TAMPILKAN DAFTAR ANIME
function renderAnimeList(list) {
  const container = document.getElementById('anime-list');
  if (!container) return;
  container.innerHTML = '';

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
    container.appendChild(card);
  });

  const countEl = document.getElementById('result-count');
  if (countEl) countEl.textContent = `${list.length} anime`;
}

// TAMPILKAN DETAIL ANIME
function showDetail(anime) {
  const section = document.querySelector('.anime-section');
  const sidebar = document.querySelector('.sidebar');
  const mainLayout = document.querySelector('.main-layout');
  const heading = document.getElementById('section-heading');

  // Sembunyikan sidebar & judul
  if (sidebar) sidebar.style.display = 'none';
  if (mainLayout) mainLayout.style.gridTemplateColumns = '1fr';
  if (heading) heading.style.display = 'none';

  // Tampilkan halaman detail
  section.innerHTML = `
    <div class="detail-wrap">
      <button class="back-btn" id="backBtn">← Kembali ke Daftar</button>
      
      <div class="detail-header">
        <div class="detail-poster">
          <img src="${anime.img}" alt="${anime.titleJp}">
        </div>
        <div class="detail-info">
          <h1>${anime.titleJp}</h1>
          <div class="detail-meta">
            <span>⭐ ${anime.rating}</span>
            <span>${anime.tipe}</span>
            <span>${anime.tahun}</span>
            <span>⏱️ ${anime.durasi}</span>
          </div>
          <div class="detail-genres">
            ${anime.genre.map(g => `<span>${g}</span>`).join('')}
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
    </div>
  `;

  // TOMBOL KEMBALI
  document.getElementById('backBtn').onclick = goBack;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// KEMBALI KE DAFTAR UTAMA
function goBack() {
  const section = document.querySelector('.anime-section');
  const sidebar = document.querySelector('.sidebar');
  const mainLayout = document.querySelector('.main-layout');
  const heading = document.getElementById('section-heading');

  // Kembalikan tampilan semula
  if (sidebar) sidebar.style.display = 'block';
  if (mainLayout) mainLayout.style.gridTemplateColumns = '1fr 320px';
  if (heading) heading.style.display = 'block';

  renderAnimeList(getFilteredList());
  renderSidebar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// AMBIL DATA SESUAI FILTER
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
          <p>${a.totalEpisode} • Baru</p>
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

// INISIALISASI SAAT HALAMAN DIMUAT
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

  // Banner buttons - buka Spy x Family
  document.getElementById('banner-watch')?.addEventListener('click', () => {
    showDetail(animeList[0]);
  });
  document.getElementById('banner-detail')?.addEventListener('click', () => {
    showDetail(animeList[0]);
  });
});
