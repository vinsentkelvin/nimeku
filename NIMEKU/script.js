// === DAFTAR ANIME TERBARU MUSE INDONESIA ===
const animeList = [
  {
    id: 1,
    title: "Pernikahan Kunang-Kunang",
    titleEn: "Hotaru no Yomeiri",
    genre: "Romansa, Drama Sejarah",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Satoko, putri bangsawan yang mengidap penyakit mematikan, terpaksa meminta perlindungan dari pembunuh bayaran — Shimpei. Pernikahan penuh kebohongan yang perlahan berubah cinta.",
    img: "images/hotaru-no-yomeiri.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Hotaru%20no%20Yomeiri",
    episodes: [
      { ep: 1, title: "Perempuan yang Menikah untuk Menyelamatkan Diri", link: "https://www.youtube.com/@MuseIndonesia/search?query=Hotaru%20no%20Yomeiri%20Episode%201" },
      { ep: 2, title: "Pertemuan yang Tak Direncanakan", link: "https://www.youtube.com/@MuseIndonesia/search?query=Hotaru%20no%20Yomeiri%20Episode%202" },
      { ep: 3, title: "Malam yang Berubah Hangat", link: "https://www.youtube.com/@MuseIndonesia/search?query=Hotaru%20no%20Yomeiri%20Episode%203" }
    ]
  },
  {
    id: 2,
    title: "Detektif Sudah Mati Musim 2",
    titleEn: "Tantei wa Mou, Shindeiru. S2",
    genre: "Misteri, Komedi",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Setelah kepergian Siesta, kehidupan Kimihiko kembali berubah. Misteri baru datang dan petualangan baru pun dimulai.",
    img: "images/tantei-wa-mou-shindeiru-s2.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Tantei%20wa%20Mou%20Shindeiru%20Season%202",
    episodes: [
      { ep: 1, title: "Kehidupan yang Tenang Sementara", link: "https://www.youtube.com/@MuseIndonesia/search?query=Tantei%20wa%20Mou%20Shindeiru%20S2%20Episode%201" },
      { ep: 2, title: "Gadis Misterius", link: "https://www.youtube.com/@MuseIndonesia/search?query=Tantei%20wa%20Mou%20Shindeiru%20S2%20Episode%202" }
    ]
  },
  {
    id: 3,
    title: "Penyihir Terkuat Mulai dari Nol",
    titleEn: "Sekai Saikyou no Majo",
    genre: "Fantasi, Petualangan, Komedi",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Lorna, penyihir terkuat yang diusir dari desanya, memulai petualangan baru dengan skill unik yang tak dimiliki siapa pun.",
    img: "images/sekaisaikyounomajo.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Sekai%20Saikyou%20no%20Majo",
    episodes: [
      { ep: 1, title: "Diusir, Petualangan Dimulai", link: "https://www.youtube.com/@MuseIndonesia/search?query=Sekai%20Saikyou%20no%20Majo%20Episode%201" },
      { ep: 2, title: "Kota Pertama dan Teman Baru", link: "https://www.youtube.com/@MuseIndonesia/search?query=Sekai%20Saikyou%20no%20Majo%20Episode%202" }
    ]
  },
  {
    id: 4,
    title: "Yomi no Tsugai",
    titleEn: "Yomi no Tsugai",
    genre: "Fantasi, Aksi, Petualangan",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Kembar Yuru dan Asa hidup di desa terpencil yang terisolasi dari dunia luar. Takdir mereka berubah saat sesuatu dari luar masuk ke desa.",
    img: "images/yomi-no-tsugai.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Yomi%20no%20Tsugai",
    episodes: [
      { ep: 1, title: "Desa yang Terisolasi", link: "https://www.youtube.com/@MuseIndonesia/search?query=Yomi%20no%20Tsugai%20Episode%201" },
      { ep: 2, title: "Sesuatu yang Datang dari Luar", link: "https://www.youtube.com/@MuseIndonesia/search?query=Yomi%20no%20Tsugai%20Episode%202" }
    ]
  },
  {
    id: 5,
    title: "MARRIAGETOXIN",
    titleEn: "MARRIAGETOXIN",
    genre: "Aksi, Komedi Romantis",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Seorang agen rahasia harus menikah dengan putri musuh untuk misi. Pernikahan palsu yang perlahan menjadi nyata.",
    img: "images/marriage-toxin.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=MARRIAGETOXIN",
    episodes: [
      { ep: 1, title: "Misi Pernikahan Dimulai", link: "https://www.youtube.com/@MuseIndonesia/search?query=MARRIAGETOXIN%20Episode%201" },
      { ep: 2, title: "Kehidupan Bersama yang Canggung", link: "https://www.youtube.com/@MuseIndonesia/search?query=MARRIAGETOXIN%20Episode%202" }
    ]
  },
  {
    id: 6,
    title: "Toaru Anbu no ITEM",
    titleEn: "A Certain Dark Item",
    genre: "Aksi, Fantasi Ilmiah",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Cerita berfokus pada empat gadis anggota unit rahasia 'ITEM' di Kota Akademi. Di balik tugas berat, mereka juga punya ikatan persahabatan unik.",
    img: "images/toaru-anbu-no-item.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Toaru%20Anbu%20no%20ITEM",
    episodes: [
      { ep: 1, title: "Unit ITEM — Anggota Baru", link: "https://www.youtube.com/@MuseIndonesia/search?query=Toaru%20Anbu%20no%20ITEM%20Episode%201" },
      { ep: 2, title: "Pekerjaan yang Tak Selalu Berjalan Lancar", link: "https://www.youtube.com/@MuseIndonesia/search?query=Toaru%20Anbu%20no%20ITEM%20Episode%202" }
    ]
  },
  {
    id: 7,
    title: "Sasaki to Pii-chan S2",
    titleEn: "Sasaki and Pii-chan Season 2",
    genre: "Isekai, Komedi, Petualangan",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Kehidupan biasa Sasaki dan burung beo Pii-chan berlanjut. Masih bolak-balik dunia nyata dan dunia lain, menghadapi masalah baru dengan cara yang unik.",
    img: "images/sasaki-to-pii-chan-s2.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Sasaki%20to%20Pii-chan%20Season%202",
    episodes: [
      { ep: 1, title: "Kehidupan yang Tenang Sebentar", link: "https://www.youtube.com/@MuseIndonesia/search?query=Sasaki%20to%20Pii-chan%20S2%20Episode%201" },
      { ep: 2, title: "Masalah Baru di Dunia Lain", link: "https://www.youtube.com/@MuseIndonesia/search?query=Sasaki%20to%20Pii-chan%20S2%20Episode%202" }
    ]
  },
  {
    id: 8,
    title: "Diamond no Ace Act II S2 Part 2",
    titleEn: "Ace of Diamond Act II Second Season Part 2",
    genre: "Olahraga, Drama",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Lanjutan perjalanan Eijun Sawamura dan tim bisbol Seido menuju kejuaraan nasional. Semangat dan air mata di lapangan hijau.",
    img: "images/diamond-no-ace-s2.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Diamond%20no%20Ace%20Act%20II%20Second%20Season",
    episodes: [
      { ep: 1, title: "Fase Baru Dimulai", link: "https://www.youtube.com/@MuseIndonesia/search?query=Diamond%20no%20Ace%20Act%20II%20S2%20Part%202%20Episode%201" },
      { ep: 2, title: "Lawan yang Tangguh", link: "https://www.youtube.com/@MuseIndonesia/search?query=Diamond%20no%20Ace%20Act%20II%20S2%20Part%202%20Episode%202" }
    ]
  }
];

// === FUNGSI MENAMPILKAN DAFTAR ANIME ===
let animeTerpilih = null;

function tampilkanDaftarAnime(list) {
  const wadah = document.getElementById('anime-list');
  if (!wadah) return;
  wadah.innerHTML = '';
  
  list.forEach(anime => {
    const kartu = document.createElement('div');
    kartu.className = 'anime-card';
    kartu.innerHTML = `
      <div class="anime-cover" data-id="${anime.id}" style="cursor:pointer;">
        <img src="${anime.img}" alt="${anime.title}" loading="lazy" onerror="this.src='https://picsum.photos/seed/${anime.id}/400/560'">
        <div class="anime-info">
          <span style="background: ${anime.status === 'Sedang Tayang' ? '#34d399' : '#6366f1'}; color:#0f172a; font-size:0.7rem; padding:2px 8px; border-radius:12px;">${anime.status}</span>
          <h3 style="margin-top:6px;">${anime.title}</h3>
          <p style="color:#a5b4fc; font-size:0.85rem;">${anime.genre}</p>
          <p style="font-size:0.8rem; color:#9ca3af;">${anime.totalEpisodes} Episode</p>
          <p style="margin-top:6px; font-size:0.85rem; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${anime.desc}</p>
          <button style="margin-top:10px; background:linear-gradient(90deg,#3b82f6,#8b5cf6); color:white; border:none; padding:6px 14px; border-radius:6px; cursor:pointer; font-size:0.85rem;">▶ Lihat Episode</button>
        </div>
      </div>
    `;
    wadah.appendChild(kartu);
    
    kartu.querySelector('.anime-cover').addEventListener('click', () => bukaDetailAnime(anime.id));
  });
  
  document.getElementById('result-count').textContent = `${list.length} anime ditemukan`;
}

// === BUKA DETAIL & DAFTAR EPISODE ===
function bukaDetailAnime(id) {
  animeTerpilih = animeList.find(a => a.id === id);
  if (!animeTerpilih) return;
  
  const wadah = document.getElementById('anime-list');
  wadah.innerHTML = `
    <div style="grid-column:1/-1; margin-bottom:20px;">
      <button id="kembali-btn" style="background:#1e293b; color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; margin-bottom:15px;">← Kembali ke Daftar</button>
    </div>
    
    <div style="grid-column:1/-1; display:flex; flex-wrap:wrap; gap:25px; margin-bottom:30px;">
      <div style="flex:1 1 250px;">
        <img src="${animeTerpilih.img}" alt="${animeTerpilih.title}" style="width:100%; border-radius:8px; object-fit:cover; min-height:300px;" onerror="this.src='https://picsum.photos/seed/${animeTerpilih.id}/400/560'">
      </div>
      <div style="flex:2 1 300px;">
        <h2 style="font-size:1.5rem; margin-bottom:8px;">${animeTerpilih.title}</h2>
        <p style="color:#a5b4fc; margin-bottom:8px;">${animeTerpilih.genre}</p>
        <span style="background:${animeTerpilih.status === 'Sedang Tayang' ? '#34d399' : '#6366f1'}; color:#0f172a; font-size:0.8rem; padding:3px 10px; border-radius:12px;">${animeTerpilih.status}</span>
        <p style="margin-top:12px; color:#d1d5db;">${animeTerpilih.desc}</p>
        <p style="margin-top:8px; color:#9ca3af;">Total Episode: ${animeTerpilih.totalEpisodes}</p>
        <a href="${animeTerpilih.channel}" target="_blank" style="display:inline-block; margin-top:12px; background:#ff0000; color:white; padding:8px 16px; border-radius:6px; text-decoration:none; font-size:0.9rem;">▶ Buka Channel Muse Indonesia</a>
      </div>
    </div>
    
    <div style="grid-column:1/-1;">
      <h3 style="margin-bottom:15px;">📺 Daftar Episode</h3>
      <div style="display:flex; flex-direction:column; gap:10px;" id="daftar-episode">
        ${animeTerpilih.episodes.map(ep => `
          <a href="${ep.link}" target="_blank" style="display:flex; align-items:center; gap:15px; background:#1e293b; padding:12px 16px; border-radius:8px; text-decoration:none; color:inherit;">
            <span style="background:#3b82f6; color:white; min-width:40px; height:40px; display:flex; align-items:center; justify-content:center; border-radius:6px; font-weight:bold;">${ep.ep}</span>
            <div style="flex:1;">
              <p style="font-weight:500; margin:0;">${ep.title}</p>
              <p style="font-size:0.8rem; color:#9ca3af; margin:4px 0 0 0;">Klik untuk tonton di YouTube</p>
            </div>
            <span style="color:#34d399;">▶ Tonton</span>
          </a>
        `).join('')}
        <p style="text-align:center; color:#6b7280; font-size:0.85rem; margin-top:10px;">Episode baru akan ditambahkan setiap minggu. Nyalakan lonceng di channel Muse Indonesia!</p>
      </div>
    </div>
  `;
  
  document.getElementById('kembali-btn').addEventListener('click', () => {
    tampilkanDaftarAnime(animeList);
    animeTerpilih = null;
  });
}

// === FILTER & PENCARIAN ===
document.getElementById('genre-filter').addEventListener('change', function() {
  if (animeTerpilih) return;
  const nilai = this.value;
  const hasil = nilai === 'all' ? animeList : animeList.filter(a => a.genre.includes(nilai));
  tampilkanDaftarAnime(hasil);
});

document.getElementById('search-anime').addEventListener('input', function() {
  if (animeTerpilih) return;
  const kata = this.value.toLowerCase().trim();
  const hasil = kata === '' ? animeList : animeList.filter(a => 
    a.title.toLowerCase().includes(kata) || a.genre.toLowerCase().includes(kata)
  );
  tampilkanDaftarAnime(hasil);
});

// === MULAI ===
document.addEventListener('DOMContentLoaded', () => tampilkanDaftarAnime(animeList));
