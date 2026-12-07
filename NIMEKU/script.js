// ==============================================
// DATA ANIME
// ==============================================
const animeList = [
  {
    id: 10,
    titleJp: "Spy x Family",
    titleId: "Spy x Family",
    pageTitle: "Nonton Spy x Family Subtitle Indonesia",
    genre: ["Komedi", "Aksi", "Romansa"],
    status: "Selesai",
    tahun: "2022",
    durasi: "24 min",
    tipe: "TV Series",
    kualitas: "HD",
    totalEpisode: "12 Episode",
    rating: "8.5",
    sumber: "Muse Indonesia",
    img: "https://i.postimg.cc/7hzGRMtC/personajes-de-spy-x-family-9908.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Spy%20x%20Family",
    episodes: [
      { ep: 1, title: "EPISODE 1 S1", link: "https://www.youtube.com/watch?v=ftYlLDRjh38" },
      { ep: 2, title: "EPISODE 2 S1", link: "https://www.youtube.com/watch?v=wOHVFHTYoSA" },
      { ep: 3, title: "EPISODE 3 S1", link: "https://www.youtube.com/watch?v=piq46ZRYSwk" },
      { ep: 4, title: "EPISODE 4 S1", link: "https://www.youtube.com/watch?v=dyBIJmbhINU" },
      { ep: 5, title: "EPISODE 5 S1", link: "https://www.youtube.com/watch?v=Ag03fRl0_qg" },
      { ep: 6, title: "EPISODE 6 S1", link: "https://www.youtube.com/watch?v=y__zYZx2Xok" },
      { ep: 7, title: "EPISODE 7 S1", link: "https://www.youtube.com/watch?v=xcyESTuawZg" },
      { ep: 8, title: "EPISODE 8 S1", link: "https://www.youtube.com/watch?v=2gTJc18NZLI" },
      { ep: 9, title: "EPISODE 9 S1", link: "https://www.youtube.com/watch?v=kCjxVtkSa20" },
      { ep: 10, title: "EPISODE 10 S1", link: "https://www.youtube.com/watch?v=KdCVoJcJiG4" },
      { ep: 11, title: "EPISODE 11 S1", link: "https://www.youtube.com/watch?v=w4QpayF4Oxc" },
      { ep: 12, title: "EPISODE 12 S1", link: "https://www.youtube.com/watch?v=Je4x1zHRd3o" }
    ],
    desc: "Seorang mata-mata terampil bernama Twilight ditugaskan untuk menjalankan misi rahasia kelas kakap, Operasi Strix. Dia harus menyelidiki rencana seorang pria berbahaya yang dapat mengancam perdamaian antara Negara Timur dan Negara Barat. Saat melaksanakan misi tersebut, Twilight diharuskan mempunyai istri dan anak palsu agar dapat mendekati targetnya, Donovan Desmond. Namun, istri dan anak palsu Twilight bukanlah sembarang orang, bahkan mereka bisa dikategorikan sebagai orang berbahaya. Istrinya yang bernama Yor merupakan seorang pembunuh, sedangkan anak perempuannya Anya adalah seorang telepati. Mereka bertiga menjadi keluarga palsu dan tinggal bersama sambil merahasiakan identitas masing-masing."
  },
  {
    id: 1,
    titleJp: "Frieren: Beyond Journey's End",
    titleId: "Frieren: Beyond Journey's End",
    pageTitle: "Nonton Frieren: Beyond Journey's End Subtitle Indonesia",
    genre: ["Fantasi", "Petualangan", "Drama"],
    status: "Selesai",
    tahun: "2023",
    durasi: "28 min",
    tipe: "TV Series",
    kualitas: "HD",
    totalEpisode: "28 Episode",
    rating: "9.1",
    sumber: "Muse Indonesia",
    img: "https://i.postimg.cc/9QzZ8fFb/frieren.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Frieren",
    episodes: [
      { ep: 1, title: "EPISODE 01", link: "https://www.youtube.com/watch?v=example1" },
      { ep: 2, title: "EPISODE 02", link: "https://www.youtube.com/watch?v=example2" }
    ],
    desc: "Setelah Raja Iblis tumbang, pahlawan yang menempuh perjalanan ribuan tahun masih memiliki sihir yang belum selesai. Ini adalah kisah tentang perjalanan pulang yang tak pernah berakhir, tentang bagaimana seorang elf bernama Frieren memahami arti kehidupan dan waktu yang berlalu."
  },
  {
    id: 2,
    titleJp: "Attack on Titan Season 1",
    titleId: "Attack on Titan Season 1",
    pageTitle: "Nonton Attack on Titan Season 1 Subtitle Indonesia",
    genre: ["Aksi", "Drama", "Fantasi"],
    status: "Selesai",
    tahun: "2013",
    durasi: "24 min",
    tipe: "TV Series",
    kualitas: "HD",
    totalEpisode: "25 Episode",
    rating: "8.5",
    sumber: "Official",
    img: "https://i.postimg.cc/mD9J3xQs/aot.jpg",
    channel: "",
    episodes: [
      { ep: 1, title: "EPISODE 01", link: "" }
    ],
    desc: "Beratus tahun lamanya umat manusia hidup dalam ketakutan terhadap para Titan. Cerita mengikuti Eren Yeager yang bersumpah akan membasmi semua Titan setelah kampung halamannya dihancurkan."
  },
  {
    id: 3,
    titleJp: "Demon Slayer Season 1",
    titleId: "Demon Slayer Season 1",
    pageTitle: "Nonton Demon Slayer Season 1 Subtitle Indonesia",
    genre: ["Aksi", "Fantasi"],
    status: "Selesai",
    tahun: "2019",
    durasi: "24 min",
    tipe: "TV Series",
    kualitas: "HD",
    totalEpisode: "26 Episode",
    rating: "8.2",
    sumber: "Official",
    img: "https://i.postimg.cc/0yVbVjwG/demon-slayer.jpg",
    channel: "",
    episodes: [
      { ep: 1, title: "EPISODE 01", link: "" }
    ],
    desc: "Tanjiro Kamado memulai perjalanan menjadi pembasmi iblis setelah keluarganya dibantai dan adiknya berubah menjadi iblis."
  },
  {
    id: 4,
    titleJp: "One Punch Man Season 1",
    titleId: "One Punch Man Season 1",
    pageTitle: "Nonton One Punch Man Season 1 Subtitle Indonesia",
    genre: ["Aksi", "Komedi"],
    status: "Selesai",
    tahun: "2015",
    durasi: "24 min",
    tipe: "TV Series",
    kualitas: "HD",
    totalEpisode: "12 Episode",
    rating: "8.2",
    sumber: "Official",
    img: "https://i.postimg.cc/FsKNj35k/one-punch.jpg",
    channel: "",
    episodes: [
      { ep: 1, title: "EPISODE 01", link: "" }
    ],
    desc: "Seorang pahlawan yang terlalu kuat sehingga bisa mengalahkan musuh hanya dengan satu pukulan. Kisah tentang pahlawan terkuat yang merasa kurang."
  },
  {
    id: 5,
    titleJp: "Sword Art Online",
    titleId: "Sword Art Online",
    pageTitle: "Nonton Sword Art Online Subtitle Indonesia",
    genre: ["Aksi", "Romansa", "Fantasi"],
    status: "Selesai",
    tahun: "2012",
    durasi: "24 min",
    tipe: "TV Series",
    kualitas: "HD",
    totalEpisode: "25 Episode",
    rating: "8.5",
    sumber: "Official",
    img: "https://i.postimg.cc/63ZbMZq8/sao.jpg",
    channel: "",
    episodes: [
      { ep: 1, title: "EPISODE 01", link: "" }
    ],
    desc: "Ribuan pemain terjebak di dalam sebuah game VRMMORPG. Jika mereka mati di dalam game, mereka mati juga di dunia nyata. Satu-satunya cara keluar adalah menyelesaikan game-nya."
  },
  {
    id: 6,
    titleJp: "Kimi no Na wa",
    titleId: "Kimi no Na wa",
    pageTitle: "Nonton Kimi no Na wa Subtitle Indonesia",
    genre: ["Romansa", "Fantasi", "Drama"],
    status: "Film",
    tahun: "2016",
    durasi: "106 min",
    tipe: "Movie",
    kualitas: "HD",
    totalEpisode: "1 Film",
    rating: "8.5",
    sumber: "Official",
    img: "https://i.postimg.cc/Wz53t99k/kimi-no-nawa.jpg",
    channel: "",
    episodes: [],
    desc: "Seorang anak laki-laki di kota dan seorang anak perempuan di pedesaan tiba-tiba saling bertukar tubuh. Sebuah kisah cinta yang melintasi ruang dan waktu."
  }
];

// ==============================================
// VARIABEL GLOBAL
// ==============================================
let animeTerpilih = null;
let filterGenre = 'all';

// ==============================================
// FUNGSI RENDER DAFTAR ANIME
// ==============================================
function tampilkanAnime(list) {
  const wadah = document.getElementById('anime-list');
  if (!wadah) return;
  wadah.innerHTML = '';

  list.forEach(anime => {
    const kartu = document.createElement('div');
    kartu.className = 'anime-card';
    kartu.innerHTML = `
      <span class="rating-badge">⭐ ${anime.rating}</span>
      <span class="ep-badge">${anime.totalEpisode.replace(' Episode', '')}</span>
      <span class="sub-badge">SUB INDO</span>
      <img src="${anime.img}" alt="${anime.titleJp}" loading="lazy" onerror="this.src='https://via.placeholder.com/170x227/1a132b/e0e7ff?text=${anime.titleJp.charAt(0)}'">
      <h3>${anime.titleJp}</h3>
      <p>${anime.tipe} • ${anime.tahun}</p>
    `;
    kartu.addEventListener('click', () => bukaDetailAnime(anime.id));
    wadah.appendChild(kartu);
  });

  const info = document.getElementById('result-count');
  if (info) info.textContent = `${list.length} anime ditemukan`;
}

// ==============================================
// BUKA HALAMAN DETAIL
// ==============================================
function bukaDetailAnime(id) {
  animeTerpilih = animeList.find(a => a.id === id);
  if (!animeTerpilih) return;

  const wadah = document.querySelector('.anime-section');
  const sidebar = document.querySelector('.sidebar');
  const mainLayout = document.querySelector('.main-layout');

  // Sembunyikan daftar & sidebar
  wadah.innerHTML = '';
  if (sidebar) sidebar.style.display = 'none';
  if (mainLayout) mainLayout.style.gridTemplateColumns = '1fr';

  // Tampilkan detail
  wadah.innerHTML = `
    <div class="detail-wrap">
      <button class="back-btn" id="kembali-btn">← Kembali ke Daftar</button>
      
      <div class="detail-header">
        <div class="detail-poster">
          <img src="${animeTerpilih.img}" alt="${animeTerpilih.titleJp}">
        </div>
        <div class="detail-info">
          <h1>${animeTerpilih.titleJp}</h1>
          <div class="detail-meta">
            <span>⭐ ${animeTerpilih.rating}</span>
            <span>${animeTerpilih.tipe}</span>
            <span>${animeTerpilih.tahun}</span>
            <span>⏱️ ${animeTerpilih.durasi}</span>
          </div>
          <div class="detail-genres">
            ${animeTerpilih.genre.map(g => `<span>${g}</span>`).join('')}
          </div>
          <div class="detail-synopsis">
            <h3>Sinopsis</h3>
            <p>${animeTerpilih.desc}</p>
          </div>
          ${animeTerpilih.channel ? `<a href="${animeTerpilih.channel}" target="_blank" class="channel-link">📺 Buka Channel ${animeTerpilih.sumber}</a>` : ''}
        </div>
      </div>

      ${animeTerpilih.episodes.length > 0 ? `
        <div class="episodes-section">
          <h3>Daftar Episode</h3>
          <div class="episodes-grid">
            ${animeTerpilih.episodes.map(ep => `
              <a href="${ep.link}" target="_blank" class="episode-item">
                <span class="episode-num">${ep.ep}</span>
                <span class="episode-title">${ep.title}</span>
                <span class="episode-arrow">▶</span>
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <p class="footer-note">Semua video disediakan oleh ${animeTerpilih.sumber} • Klik episode untuk menonton</p>
    </div>
  `;

  // Event tombol kembali
  document.getElementById('kembali-btn').addEventListener('click', kembaliKeBeranda);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==============================================
// KEMBALI KE BERANDA
// ==============================================
function kembaliKeBeranda() {
  animeTerpilih = null;
  const sidebar = document.querySelector('.sidebar');
  const mainLayout = document.querySelector('.main-layout');
  
  if (sidebar) sidebar.style.display = 'block';
  if (mainLayout) mainLayout.style.gridTemplateColumns = '1fr 320px';
  
  terapkanFilterDanTampilkan();
}

// ==============================================
// UPDATE SIDEBAR: UPDATE TERBARU
// ==============================================
function tampilkanUpdateTerbaru() {
  const wadah = document.getElementById('update-terbaru');
  if (!wadah) return;
  
  const terbaru = animeList.slice(0, 4);
  wadah.innerHTML = terbaru.map(anime => `
    <div class="update-item" data-id="${anime.id}">
      <img src="${anime.img}" alt="${anime.titleJp}" loading="lazy">
      <div class="info">
        <h4>${anime.titleJp}</h4>
        <p>${anime.totalEpisode} • Baru diperbarui</p>
      </div>
    </div>
  `).join('');

  // Tambah klik
  wadah.querySelectorAll('.update-item').forEach(item => {
    item.addEventListener('click', () => {
      const id = parseInt(item.getAttribute('data-id'));
      bukaDetailAnime(id);
    });
  });
}

// ==============================================
// UPDATE SIDEBAR: SKOR TERTINGGI
// ==============================================
function tampilkanSkorTertinggi() {
  const wadah = document.getElementById('top-rated');
  if (!wadah) return;
  
  const teratas = [...animeList].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating)).slice(0, 5);
  wadah.innerHTML = teratas.map((anime, index) => `
    <div class="top-item" data-id="${anime.id}">
      <span class="num">${index + 1}</span>
      <img src="${anime.img}" alt="${anime.titleJp}" loading="lazy">
      <div class="info">
        <h4>${anime.titleJp}</h4>
        <p>${anime.tipe} • ${anime.tahun}</p>
        <p class="score">⭐ ${anime.rating}</p>
      </div>
    </div>
  `).join('');

  wadah.querySelectorAll('.top-item').forEach(item => {
    item.addEventListener('click', () => {
      const id = parseInt(item.getAttribute('data-id'));
      bukaDetailAnime(id);
    });
  });
}

// ==============================================
// FILTER BERDASARKAN GENRE
// ==============================================
function terapkanFilterDanTampilkan() {
  let hasil = animeList;
  if (filterGenre !== 'all') {
    hasil = animeList.filter(a => a.genre.includes(filterGenre));
  }
  tampilkanAnime(hasil);
}

// ==============================================
// INISIALISASI SAAT HALAMAN DIMUAT
// ==============================================
document.addEventListener('DOMContentLoaded', () => {
  tampilkanAnime(animeList);
  tampilkanUpdateTerbaru();
  tampilkanSkorTertinggi();

  // Filter genre klik
  document.querySelectorAll('.genre-tag').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.genre-tag').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterGenre = btn.getAttribute('data-genre');
      terapkanFilterDanTampilkan();
    });
  });

  // Pencarian
  const kotakCari = document.getElementById('search-anime');
  if (kotakCari) {
    kotakCari.addEventListener('input', (e) => {
      const kata = e.target.value.toLowerCase().trim();
      let hasil = animeList;
      if (kata) {
        hasil = animeList.filter(a =>
          a.titleJp.toLowerCase().includes(kata) ||
          a.titleId.toLowerCase().includes(kata)
        );
      }
      tampilkanAnime(hasil);
    });
  }

  // Tombol banner
  document.getElementById('banner-detail')?.addEventListener('click', () => {
    bukaDetailAnime(1); // Frieren
  });
  document.getElementById('banner-watch')?.addEventListener('click', () => {
    bukaDetailAnime(1);
  });
});
