// ==============================================
// DAFTAR ANIME - MUDAH DITAMBAH & DIUBAH
// ==============================================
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
      { ep: 1, title: "Operasi Strix", videoId: "ftYlLDRjh38&list" },
      { ep: 2, title: "Temu Pertama", videoId: "wOHVFHTYoSA&list" }
    ]
  }
];

// ==============================================
// KODE TAMPILAN - JANGAN DIUBAH
// ==============================================
let animeTerpilih = null;

function tampilkanDaftarAnime(list) {
  const wadah = document.getElementById('anime-list');
  if (!wadah) return;
  wadah.innerHTML = '';
  
  list.forEach(anime => {
    const kartu = document.createElement('div');
    kartu.className = 'anime-card';
    kartu.innerHTML = `
      <div style="cursor:pointer;" data-id="${anime.id}" class="anime-cover">
        <img src="${anime.img}" alt="${anime.titleJp}" loading="lazy" onerror="this.src='https://picsum.photos/seed/${anime.id}/400/560'">
        <div class="anime-info">
          <span style="background: #10b981; color:#0f172a; font-size:0.7rem; padding:2px 8px; border-radius:12px;">${anime.status}</span>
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
        <img src="${animeTerpilih.img}" alt="${animeTerpilih.titleJp}" style="width:100%; border-radius:8px; object-fit:cover; min-height:300px;">
      </div>
      <div style="flex:2 1 300px;">
        <p style="color:#818cf8; font-size:0.9rem; margin-bottom:4px;">${animeTerpilih.titleJp}</p>
        <h2 style="font-size:1.5rem; margin-bottom:8px;">${animeTerpilih.titleId}</h2>
        <p style="color:#a5b4fc; margin-bottom:8px;">${animeTerpilih.genre}</p>
        <span style="background:#10b981; color:#0f172a; font-size:0.8rem; padding:3px 10px; border-radius:12px;">${animeTerpilih.status}</span>
        <p style="margin-top:12px; color:#d1d5db;">${animeTerpilih.desc}</p>
        <p style="margin-top:8px; color:#9ca3af;">Total Episode: ${animeTerpilih.totalEpisodes}</p>
        <a href="${animeTerpilih.channel}" target="_blank" style="display:inline-block; margin-top:12px; background:#ff0000; color:white; padding:8px 16px; border-radius:6px; text-decoration:none; font-size:0.9rem;">📺 Channel Muse Indonesia</a>
      </div>
    </div>
    
    <div style="grid-column:1/-1; margin-top:20px;">
      <h3 style="margin-bottom:15px;">📺 Daftar Episode — Klik untuk Tonton</h3>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${animeTerpilih.episodes.map((ep, idx) => `
          <div data-idx="${idx}" class="baris-episode" style="cursor:pointer; display:flex; align-items:center; gap:15px; background:#1e293b; padding:12px 16px; border-radius:8px;">
            <span style="background:#3b82f6; color:white; min-width:40px; height:40px; display:flex; align-items:center; justify-content:center; border-radius:6px; font-weight:bold;">${ep.ep}</span>
            <div style="flex:1;">
              <p style="font-weight:500; margin:0;">${ep.title}</p>
              <p style="font-size:0.8rem; color:#9ca3af; margin:4px 0 0 0;">Klik untuk memutar video</p>
            </div>
            <span style="color:#34d399;">▶ Tonton</span>
          </div>
        `).join('')}
      </div>
    </div>
    
    <div id="tempat-video" style="grid-column:1/-1; margin-top:25px; display:none;"></div>
    
    <p style="grid-column:1/-1; text-align:center; color:#6b7280; font-size:0.8rem; margin-top:15px;">
      Sumber video: <strong>Muse Indonesia</strong> • 
      <a href="${animeTerpilih.channel}" target="_blank" style="color:#60a5fa;">Buka Channel YouTube ↗</a>
    </p>
  `;
  
  document.getElementById('kembali-btn').addEventListener('click', () => {
    tampilkanDaftarAnime(animeList);
    animeTerpilih = null;
  });
  
  animeTerpilih.episodes.forEach((ep, idx) => {
    const baris = document.querySelector(`.baris-episode[data-idx="${idx}"]`);
    const tempatVideo = document.getElementById('tempat-video');
    if (baris && tempatVideo) {
      baris.addEventListener('click', () => {
        tempatVideo.style.display = 'block';
        tempatVideo.innerHTML = `
          <div style="background:#1e293b; padding:20px; border-radius:10px;">
            <h4 style="margin-bottom:12px; color:#e0e7ff;">▶ ${ep.title}</h4>
            <div style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden; border-radius:8px;">
              <iframe 
                src="https://www.youtube.com/embed/${ep.videoId}?rel=0&modestbranding=1&list=0"
                style="position:absolute; top:0; left:0; width:100%; height:100%; border:none;"
                allowfullscreen 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture">
              </iframe>
            </div>
            <p style="margin-top:10px; font-size:0.8rem; color:#9ca3af;">
              <a href="https://www.youtube.com/watch?v=${ep.videoId}" target="_blank" style="color:#60a5fa;">🔗 Buka di YouTube</a>
            </p>
          </div>
        `;
        tempatVideo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  });
}

document.getElementById('genre-filter')?.addEventListener('change', function() {
  if (animeTerpilih) return;
  const nilai = this.value;
  const hasil = nilai === 'all' ? animeList : animeList.filter(a => a.genre.includes(nilai));
  tampilkanDaftarAnime(hasil);
});

document.getElementById('search-anime')?.addEventListener('input', function() {
  if (animeTerpilih) return;
  const kata = this.value.toLowerCase().trim();
  const hasil = kata === '' ? animeList : animeList.filter(a => 
    a.titleJp.toLowerCase().includes(kata) || 
    a.titleId.toLowerCase().includes(kata)
  );
  tampilkanDaftarAnime(hasil);
});

document.addEventListener('DOMContentLoaded', () => tampilkanDaftarAnime(animeList));
