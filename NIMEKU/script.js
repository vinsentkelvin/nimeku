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
    img: "https://i.imgur.com/Ka8Qj3L.jpg",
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
    id: 20,
    titleJp: "Classroom of the Elite",
    titleId: "Classroom of the Elite",
    pageTitle: "Nonton Classroom of the Elite Subtitle Indonesia",
    genre: ["Drama", "Sekolah", "Psikologis"],
    status: "Selesai",
    tahun: "2017",
    durasi: "24 min",
    tipe: "TV Series",
    kualitas: "HD",
    totalEpisode: "12 Episode",
    rating: "8.4",
    sumber: "Lembu Indonesia",
    img: "https://i.imgur.com/9ZbXQ6Y.jpg",
    channel: "https://www.youtube.com/@LembuIndonesia/search?query=Classroom%20of%20the%20Elite",
    episodes: [
      { ep: 1, title: "EPISODE 01", link: "" },
      { ep: 2, title: "EPISODE 02", link: "" },
      { ep: 3, title: "EPISODE 03", link: "" },
      { ep: 4, title: "EPISODE 04", link: "" },
      { ep: 5, title: "EPISODE 05", link: "" },
      { ep: 6, title: "EPISODE 06", link: "" },
      { ep: 7, title: "EPISODE 07", link: "" },
      { ep: 8, title: "EPISODE 08", link: "" },
      { ep: 9, title: "EPISODE 09", link: "" },
      { ep: 10, title: "EPISODE 10", link: "" },
      { ep: 11, title: "EPISODE 11", link: "" },
      { ep: 12, title: "EPISODE 12", link: "" }
    ],
    desc: "Sekolah Menengah Tinggi Tokyo Koudou adalah sekolah bergengsi dengan fasilitas terbaik — makan, tidur, dan akses internet gratis. Tapi di sana ada satu kebenaran keras: kelas terbaik mendapat perlakuan istimewa, kelas terburuk dibuang. Ayanokouji Kazuomi masuk ke Kelas D — kelas sampah — dengan tujuan rahasia. Dia bertemu dengan Kushida Kikyo yang ceria dan Horikita Suzune yang keras kepala. Di sini bukan kekuatan fisik yang diuji, melainkan kecerdasan, kerja sama, dan kemampuan memanipulasi orang lain."
  }
];

let animeTerpilih = null;
let filterGenre = 'all';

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
      <img src="${anime.img}" alt="${anime.titleJp}" loading="lazy">
      <h3>${anime.titleJp}</h3>
      <p>${anime.tipe} • ${anime.tahun}</p>
    `;
    kartu.addEventListener('click', () => bukaDetailAnime(anime.id));
    wadah.appendChild(kartu);
  });

  const info = document.getElementById('result-count');
  if (info) info.textContent = `${list.length} anime ditemukan`;
}

function bukaDetailAnime(id) {
  animeTerpilih = animeList.find(a => a.id === id);
  if (!animeTerpilih) return;

  const wadah = document.querySelector('.anime-section');
  const sidebar = document.querySelector('.sidebar');
  const mainLayout = document.querySelector('.main-layout');
  const heading = document.getElementById('section-heading');

  if (sidebar) sidebar.style.display = 'none';
  if (mainLayout) mainLayout.style.gridTemplateColumns = '1fr';
  if (heading) heading.style.display = 'none';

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
              <a href="${ep.link || '#'}" target="_blank" class="episode-item">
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

  document.getElementById('kembali-btn').addEventListener('click', kembaliKeBeranda);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function kembaliKeBeranda() {
  animeTerpilih = null;
  const sidebar = document.querySelector('.sidebar');
  const mainLayout = document.querySelector('.main-layout');
  const heading = document.getElementById('section-heading');
  
  if (sidebar) sidebar.style.display = 'block';
  if (mainLayout) mainLayout.style.gridTemplateColumns = '1fr 320px';
  if (heading) heading.style.display = 'block';
  
  terapkanFilterDanTampilkan();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function tampilkanUpdateTerbaru() {
  const wadah = document.getElementById('update-terbaru');
  if (!wadah) return;
  
  wadah.innerHTML = animeList.map(anime => `
    <div class="update-item" data-id="${anime.id}">
      <img src="${anime.img}" alt="${anime.titleJp}" loading="lazy">
      <div class="info">
        <h4>${anime.titleJp}</h4>
        <p>${anime.totalEpisode} • Baru diperbarui</p>
      </div>
    </div>
  `).join('');

  wadah.querySelectorAll('.update-item').forEach(item => {
    item.addEventListener('click', () => {
      const id = parseInt(item.getAttribute('data-id'));
      bukaDetailAnime(id);
    });
  });
}

function tampilkanSkorTertinggi() {
  const wadah = document.getElementById('top-rated');
  if (!wadah) return;
  
  const teratas = [...animeList].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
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

function terapkanFilterDanTampilkan() {
  let hasil = animeList;
  if (filterGenre !== 'all') {
    hasil = animeList.filter(a => a.genre.includes(filterGenre));
  }
  tampilkanAnime(hasil);
}

document.addEventListener('DOMContentLoaded', () => {
  tampilkanAnime(animeList);
  tampilkanUpdateTerbaru();
  tampilkanSkorTertinggi();

  document.querySelectorAll('.genre-tag').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.genre-tag').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterGenre = btn.getAttribute('data-genre');
      terapkanFilterDanTampilkan();
    });
  });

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

  document.getElementById('banner-detail')?.addEventListener('click', () => bukaDetailAnime(10));
  document.getElementById('banner-watch')?.addEventListener('click', () => bukaDetailAnime(10));
});
