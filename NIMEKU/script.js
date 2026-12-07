// === DAFTAR ANIME MUSE INDONESIA (Nama Jepang + Indonesia) ===
const animeList = [
  {
    id: 1,
    titleJp: "Hotaru no Yomeiri",
    titleId: "Pernikahan Kunang-Kunang",
    genre: "Romansa, Drama Sejarah",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Satoko, putri bangsawan yang mengidap penyakit mematikan, terpaksa menikah dengan pembunuh bayaran demi perlindungan.",
    img: "images/hotaru-no-yomeiri.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Hotaru%20no%20Yomeiri",
    episodes: [
      { ep: 1, title: "Pertemuan yang Tak Direncanakan", link: "https://www.youtube.com/@MuseIndonesia/search?query=Hotaru%20no%20Yomeiri%20Episode%201" },
      { ep: 2, title: "Janji Pernikahan", link: "https://www.youtube.com/@MuseIndonesia/search?query=Hotaru%20no%20Yomeiri%20Episode%202" }
    ]
  },
  {
    id: 2,
    titleJp: "Kimetsu no Yaiba",
    titleId: "Demon Slayer",
    genre: "Aksi, Petualangan, Fantasi Gelap",
    status: "Tayang Terbaru",
    totalEpisodes: "Berlanjut",
    desc: "Tanjiro Kamado berjuang melawan iblis untuk menyembuhkan adiknya yang berubah menjadi iblis.",
    img: "images/kimetsu-no-yaiba.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Kimetsu%20no%20Yaiba",
    episodes: [
      { ep: 1, title: "Saudara", link: "https://www.youtube.com/@MuseIndonesia/search?query=Kimetsu%20no%20Yaiba%20Episode%201" },
      { ep: 2, title: "Pemburu Iblis", link: "https://www.youtube.com/@MuseIndonesia/search?query=Kimetsu%20no%20Yaiba%20Episode%202" }
    ]
  },
  {
    id: 3,
    titleJp: "Tantei wa Mou, Shindeiru. S2",
    titleId: "Detektif Sudah Mati Musim 2",
    genre: "Misteri, Komedi, Romansa",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Setelah kepergian Siesta, kehidupan Kimihiko kembali berubah. Misteri baru datang menghampirinya.",
    img: "images/tantei-wa-mou-shindeiru.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Tantei%20wa%20Mou%20Shindeiru",
    episodes: [
      { ep: 1, title: "Kehidupan yang Tenang Sementara", link: "https://www.youtube.com/@MuseIndonesia/search?query=Tantei%20wa%20Mou%20Shindeiru%20S2%20Episode%201" },
      { ep: 2, title: "Gadis Misterius", link: "https://www.youtube.com/@MuseIndonesia/search?query=Tantei%20wa%20Mou%20Shindeiru%20S2%20Episode%202" }
    ]
  },
  {
    id: 4,
    titleJp: "Sekai Saikyou no Majo, Hajimemashita",
    titleId: "Penyihir Terkuat Mulai dari Nol",
    genre: "Fantasi, Petualangan, Komedi",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Lorna, penyihir terkuat yang diusir dari desanya, memulai petualangan baru di dunia luar.",
    img: "images/sekaisaikyounomajo.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Sekai%20Saikyou%20no%20Majo",
    episodes: [
      { ep: 1, title: "Diusir, Petualangan Dimulai", link: "https://www.youtube.com/@MuseIndonesia/search?query=Sekai%20Saikyou%20no%20Majo%20Episode%201" },
      { ep: 2, title: "Kota Pertama", link: "https://www.youtube.com/@MuseIndonesia/search?query=Sekai%20Saikyou%20no%20Majo%20Episode%202" }
    ]
  },
  {
    id: 5,
    titleJp: "Yomi no Tsugai",
    titleId: "Pewaris Dunia Bawah",
    genre: "Fantasi, Aksi, Petualangan",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Kembar Yuru dan Asa hidup di desa terisolasi. Takdir berubah saat sesuatu dari luar masuk.",
    img: "images/yomi-no-tsugai.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Yomi%20no%20Tsugai",
    episodes: [
      { ep: 1, title: "Desa yang Terisolasi", link: "https://www.youtube.com/@MuseIndonesia/search?query=Yomi%20no%20Tsugai%20Episode%201" },
      { ep: 2, title: "Sesuatu dari Luar", link: "https://www.youtube.com/@MuseIndonesia/search?query=Yomi%20no%20Tsugai%20Episode%202" }
    ]
  },
  {
    id: 6,
    titleJp: "MARRIAGETOXIN",
    titleId: "Racun Pernikahan",
    genre: "Aksi, Komedi Romantis",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Agen rahasia menikah dengan putri musuh untuk misi penyamaran yang berubah jadi nyata.",
    img: "images/marriage-toxin.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=MARRIAGETOXIN",
    episodes: [
      { ep: 1, title: "Misi Pernikahan Dimulai", link: "https://www.youtube.com/@MuseIndonesia/search?query=MARRIAGETOXIN%20Episode%201" },
      { ep: 2, title: "Kehidupan Bersama", link: "https://www.youtube.com/@MuseIndonesia/search?query=MARRIAGETOXIN%20Episode%202" }
    ]
  },
  {
    id: 7,
    titleJp: "Sasaki to Pii-chan S2",
    titleId: "Sasaki dan Pii-chan Musim 2",
    genre: "Isekai, Komedi, Petualangan",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Pekerja kantoran dan burung beo ajaibnya berpetualang di antara dua dunia.",
    img: "images/sasaki-to-pii-chan.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Sasaki%20to%20Pii-chan",
    episodes: [
      { ep: 1, title: "Kehidupan Kembali Normal", link: "https://www.youtube.com/@MuseIndonesia/search?query=Sasaki%20to%20Pii-chan%20S2%20Episode%201" },
      { ep: 2, title: "Masalah Baru", link: "https://www.youtube.com/@MuseIndonesia/search?query=Sasaki%20to%20Pii-chan%20S2%20Episode%202" }
    ]
  },
  {
    id: 8,
    titleJp: "Toaru Anbu no ITEM",
    titleId: "UNIT ITEM: Sisi Gelap Kota Akademi",
    genre: "Aksi, Fantasi Ilmiah",
    status: "Sedang Tayang",
    totalEpisodes: 12,
    desc: "Empat gadis elit menjalankan misi rahasia di bawah Kota Akademi.",
    img: "images/toaru-anbu-no-item.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Toaru%20Anbu%20no%20ITEM",
    episodes: [
      { ep: 1, title: "Anggota Baru", link: "https://www.youtube.com/@MuseIndonesia/search?query=Toaru%20Anbu%20no%20ITEM%20Episode%201" },
      { ep: 2, title: "Misi Pertama", link: "https://www.youtube.com/@MuseIndonesia/search?query=Toaru%20Anbu%20no%20ITEM%20Episode%202" }
    ]
  },
  {
    id: 9,
    titleJp: "Frieren: Beyond Journey's End",
    titleId: "Frieren: Perjalanan Berakhir",
    genre: "Petualangan, Drama, Fantasi",
    status: "Tayang Lengkap",
    totalEpisodes: 28,
    desc: "Seorang elf penyihir menapaki perjalanan memahami arti waktu dan kehidupan.",
    img: "images/frieren.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Frieren",
    episodes: [
      { ep: 1, title: "Akhir Perjalanan", link: "https://www.youtube.com/@MuseIndonesia/search?query=Frieren%20Episode%201" },
      { ep: 2, title: "Permintaan Terakhir", link: "https://www.youtube.com/@MuseIndonesia/search?query=Frieren%20Episode%202" }
    ]
  },
  {
    id: 10,
    titleJp: "Spy x Family",
    titleId: "Keluarga Spion",
    genre: "Komedi, Aksi, Romansa",
    status: "Tayang Lengkap",
    totalEpisodes: "Berlanjut",
    desc: "Mata-mata, pembunuh, dan pembaca pikiran — keluarga palsu yang penuh kehangatan.",
    img: "https://i.postimg.cc/7hzGRMtC/personajes-de-spy-x-family-9908.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Spy%20x%20Family",
    episodes: [
      { ep: 1, title: "Operasi Strix", link: "https://www.youtube.com/@MuseIndonesia/search?query=Spy%20x%20Family%20Episode%201" },
      { ep: 2, title: "Temu Pertama", link: "https://www.youtube.com/@MuseIndonesia/search?query=Spy%20x%20Family%20Episode%202" }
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
        <img src="${anime.img}" alt="${anime.titleJp}" loading="lazy" onerror="this.src='https://picsum.photos/seed/${anime.id}/400/560'">
        <div class="anime-info">
          <span style="background: ${anime.status === 'Sedang Tayang' ? '#34d399' : '#6366f1'}; color:#0f172a; font-size:0.7rem; padding:2px 8px; border-radius:12px;">${anime.status}</span>
          <h3 style="margin-top:4px; font-size:0.95rem; color:#a5b4fc;">${anime.titleJp}</h3>
          <p style="font-weight:bold; font-size:1.05rem; margin:2px 0;">${anime.titleId}</p>
          <p style="color:#818cf8; font-size:0.8rem;">${anime.genre}</p>
          <p style="font-size:0.8rem; color:#9ca3af;">${anime.totalEpisodes} Episode</p>
          <p style="margin-top:4px; font-size:0.85rem; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${anime.desc}</p>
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
        <img src="${animeTerpilih.img}" alt="${animeTerpilih.titleJp}" style="width:100%; border-radius:8px; object-fit:cover; min-height:300px;" onerror="this.src='https://picsum.photos/seed/${animeTerpilih.id}/400/560'">
      </div>
      <div style="flex:2 1 300px;">
        <p style="color:#818cf8; font-size:0.9rem; margin-bottom:4px;">${animeTerpilih.titleJp}</p>
        <h2 style="font-size:1.5rem; margin-bottom:8px;">${animeTerpilih.titleId}</h2>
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
    a.titleJp.toLowerCase().includes(kata) || 
    a.titleId.toLowerCase().includes(kata) ||
    a.genre.toLowerCase().includes(kata)
  );
  tampilkanDaftarAnime(hasil);
});

// === MULAI ===
document.addEventListener('DOMContentLoaded', () => tampilkanDaftarAnime(animeList));
