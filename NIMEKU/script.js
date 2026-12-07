const animeList = [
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
      { 
        ep: 1, 
        title: "Operasi Strix", 
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"  // ← GANTI DENGAN LINK EMBED ASLI
      },
      { 
        ep: 2, 
        title: "Temu Pertama", 
        embedUrl: "https://www.youtube.com/embed/VIDEO_ID_EPISODE_2"  // ← GANTI DENGAN LINK EMBED ASLI
      }
    ]
  }
  
  // === TAMBAH ANIME LAIN DI SINI DENGAN POLA SAMA ===
];

let animeTerpilih = null;
let videoTerbuka = null;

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
        <a href="${animeTerpilih.channel}" target="_blank" style="display:inline-block; margin-top:12px; background:#ff0000; color:white; padding:8px 16px; border-radius:6px; text-decoration:none; font-size:0.9rem;">📺 Channel Muse Indonesia</a>
      </div>
    </div>
    
    <div style="grid-column:1/-1;" id="kotak-video">
      <!-- Pemutar video akan muncul di sini saat diklik episode -->
    </div>
    
    <div style="grid-column:1/-1; margin-top:20px;">
      <h3 style="margin-bottom:15px;">📺 Daftar Episode — Klik untuk Tonton</h3>
      <div style="display:flex; flex-direction:column; gap:10px;" id="daftar-episode">
        ${animeTerpilih.episodes.map((ep, idx) => `
          <div data-ep="${idx}" style="cursor:pointer; display:flex; align-items:center; gap:15px; background:#1e293b; padding:12px 16px; border-radius:8px; transition:background 0.2s;" class="baris-episode">
            <span style="background:#3b82f6; color:white; min-width:40px; height:40px; display:flex; align-items:center; justify-content:center; border-radius:6px; font-weight:bold;">${ep.ep}</span>
            <div style="flex:1;">
              <p style="font-weight:500; margin:0;">${ep.title}</p>
              <p style="font-size:0.8rem; color:#9ca3af; margin:4px 0 0 0;">Klik untuk mainkan video</p>
            </div>
            <span style="color:#34d399;">▶ Tonton</span>
          </div>
        `).join('')}
        <p style="text-align:center; color:#6b7280; font-size:0.85rem; margin-top:10px;">Video dari channel resmi <strong>Muse Indonesia</strong> di YouTube. Semua hak cipta milik Muse Indonesia.</p>
      </div>
    </div>
  `;
  
  document.getElementById('kembali-btn').addEventListener('click', () => {
    tampilkanDaftarAnime(animeList);
    animeTerpilih = null;
    videoTerbuka = null;
  });
  
  // Tambah klik untuk setiap baris episode
  animeTerpilih.episodes.forEach((ep, idx) => {
    const baris = document.querySelector(`.baris-episode[data-ep="${idx}"]`);
    if (baris) {
      baris.addEventListener('click', () => bukaVideo(ep.embedUrl, ep.title));
    }
  });
}

function bukaVideo(embedUrl, judul) {
  const kotakVideo = document.getElementById('kotak-video');
  kotakVideo.innerHTML = `
    <div style="background:#1e293b; padding:20px; border-radius:10px; margin-bottom:25px;">
      <h4 style="margin-bottom:12px; color:#e0e7ff;">▶ ${judul}</h4>
      <div style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden; border-radius:8px;">
        <iframe 
          src="${embedUrl}?rel=0" 
          style="position:absolute; top:0; left:0; width:100%; height:100%; border:none;"
          allowfullscreen 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture">
        </iframe>
      </div>
      <p style="margin-top:10px; font-size:0.8rem; color:#9ca3af;">Sumber video: Muse Indonesia • Klik video untuk buka di YouTube</p>
    </div>
  `;
  window.scrollTo({ top: kotakVideo.offsetTop - 20, behavior: 'smooth' });
}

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

document.addEventListener('DOMContentLoaded', () => tampilkanDaftarAnime(animeList));
