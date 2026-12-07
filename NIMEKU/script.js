// ==============================================
// DAFTAR ANIME
// ==============================================
const animeList = [
  {
    id: 10,
    titleJp: "Spy x Family",
    titleId: "Keluarga Spion",
    genre: "Komedi, Aksi, Romansa",
    status: "Tayang Lengkap",
    totalEpisodes: "Berlanjut",
    desc: "Seorang mata-mata terampil bernama Twilight ditugaskan untuk menjalankan misi rahasia kelas kakap, Operasi Strix. Dia harus menyelidiki rencana seorang pria berbahaya yang dapat mengancam perdamaian antara Negara Timur dan Negara Barat. Saat melaksanakan misi tersebut, Twilight diharuskan mempunyai istri dan anak palsu agar dapat mendekati targetnya, Donovan Desmond.Namun, istri dan anak palsu Twilight bukanlah sembarang orang, bahkan mereka bisa dikategorikan sebagai orang berbahaya. Istrinya yang bernama Yor merupakan seorang pembunuh, sedangkan anak perempuannya Anya adalah seorang telepati. Mereka bertiga menjadi keluarga palsu dan tinggal bersama sambil merahasiakan identitas masing-masing.Lantas, bagaimana kelanjutannya? Apakah identitas mereka akan terkuak seiring berjalannya waktu?",
    img: "https://i.postimg.cc/7hzGRMtC/personajes-de-spy-x-family-9908.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Spy%20x%20Family",
    episodes: [
      { ep: 1, title: "EPISODE 1 S1", link: "https://www.youtube.com/watch?v=ftYlLDRjh38", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 2, title: "EPISODE 2 S1", link: "https://www.youtube.com/watch?v=wOHVFHTYoSA&list", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 3, title: "EPISODE 3 S1", link: "https://www.youtube.com/watch?v=piq46ZRYSwk&t", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 4, title: "EPISODE 4 S1", link: "https://www.youtube.com/watch?v=dyBIJmbhINU&t", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 5, title: "EPISODE 5 S1", link: "https://www.youtube.com/watch?v=Ag03fRl0_qg", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 6, title: "EPISODE 6 S1", link: "https://www.youtube.com/watch?v=y__zYZx2Xok", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 7, title: "EPISODE 7 S1", link: "https://www.youtube.com/watch?v=xcyESTuawZg", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 8, title: "EPISODE 8 S1", link: "https://www.youtube.com/watch?v=2gTJc18NZLI", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 9, title: "EPISODE 9 S1", link: "https://www.youtube.com/watch?v=kCjxVtkSa20", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 10, title: "EPISODE 10 S1", link: "https://www.youtube.com/watch?v=KdCVoJcJiG4", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 11, title: "EPISODE 11 S1", link: "https://www.youtube.com/watch?v=w4QpayF4Oxc", dubInfo: "🎙️ Dubbing Indonesia" },
      { ep: 12, title: "EPISODE 12 S1", link: "https://www.youtube.com/watch?v=Je4x1zHRd3o", dubInfo: "🎙️ Dubbing Indonesia" }
      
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
          <p style="color:#34d399; font-size:0.75rem; margin:4px 0;">🎙️ Tersedia Dubbing Indonesia</p>
          <p style="margin-top:4px; font-size:0.85rem; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${anime.desc}</p>
          <button style="margin-top:8px; background:linear-gradient(90deg,#3b82f6,#8b5cf6); color:white; border:none; padding:6px 14px; border-radius:6px; cursor:pointer; font-size:0.85rem;">▶ Lihat Episode</button>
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
        <p style="color:#34d399; font-size:0.9rem; margin:8px 0;">🎙️ Tersedia Dubbing Indonesia</p>
        <p style="margin-top:8px; color:#d1d5db;">${animeTerpilih.desc}</p>
        <p style="margin-top:8px; color:#9ca3af;">Total Episode: ${animeTerpilih.totalEpisodes}</p>
        <a href="${animeTerpilih.channel}" target="_blank" style="display:inline-block; margin-top:12px; background:#ff0000; color:white; padding:8px 16px; border-radius:6px; text-decoration:none; font-size:0.9rem;">📺 Channel Muse Indonesia</a>
      </div>
    </div>
    
    <div style="grid-column:1/-1; margin-top:20px;">
      <h3 style="margin-bottom:15px;">📺 Daftar Episode — Klik untuk Tonton</h3>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${animeTerpilih.episodes.map(ep => `
          <a href="${ep.link}" target="_blank" style="display:flex; align-items:center; gap:15px; background:#1e293b; padding:14px 16px; border-radius:8px; text-decoration:none; color:inherit; transition:background 0.2s;" 
             onmouseover="this.style.background='#2e3b55'" 
             onmouseout="this.style.background='#1e293b'">
            <span style="background:#3b82f6; color:white; min-width:40px; height:40px; display:flex; align-items:center; justify-content:center; border-radius:6px; font-weight:bold;">${ep.ep}</span>
            <div style="flex:1;">
              <p style="font-weight:500; margin:0;">${ep.title}</p>
              <p style="font-size:0.75rem; color:#34d399; margin:4px 0 0 0;">${ep.dubInfo}</p>
            </div>
            <span style="color:#ff0000; font-size:0.9rem;">▶ Tonton</span>
          </a>
        `).join('')}
      </div>
    </div>
    
    <p style="grid-column:1/-1; text-align:center; color:#6b7280; font-size:0.8rem; margin-top:20px; padding-top:15px; border-top:1px solid #2a2a3c;">
      🎬 Semua video ditayangkan oleh <strong>Muse Indonesia</strong> di YouTube • Klik akan membuka di tab baru
    </p>
  `;
  
  document.getElementById('kembali-btn').addEventListener('click', () => {
    tampilkanDaftarAnime(animeList);
    animeTerpilih = null;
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
