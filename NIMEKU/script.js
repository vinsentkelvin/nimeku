// ==============================================
// DAFTAR ANIME
// ==============================================
const animeList = [
  {
    id: 10,
    titleJp: "Spy x Family",
    titleId: "Spy x Family",
    pageTitle: "Nonton Spy x Family Subtitle Indonesia",
    genre: ["Komedi", "Aksi", "Romansa"],
    status: "COMPLETED",
    tahun: "2022",
    durasi: "24 min",
    tipe: "TV",
    kualitas: "HD",
    totalEpisode: "12 Episode",
    desc: "Seorang mata-mata terampil bernama Twilight ditugaskan untuk menjalankan misi rahasia kelas kakap, Operasi Strix. Dia harus menyelidiki rencana seorang pria berbahaya yang dapat mengancam perdamaian antara Negara Timur dan Negara Barat. Saat melaksanakan misi tersebut, Twilight diharuskan mempunyai istri dan anak palsu agar dapat mendekati targetnya, Donovan Desmond. Namun, istri dan anak palsu Twilight bukanlah sembarang orang, bahkan mereka bisa dikategorikan sebagai orang berbahaya. Istrinya yang bernama Yor merupakan seorang pembunuh, sedangkan anak perempuannya Anya adalah seorang telepati. Mereka bertiga menjadi keluarga palsu dan tinggal bersama sambil merahasiakan identitas masing-masing. Lantas, bagaimana kelanjutannya? Apakah identitas mereka akan terkuak seiring berjalannya waktu?",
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
    ]
  },
  {
    id: 1,
    titleJp: "Kashita Maryoku wa Revo Barai de Kyousei Choushuu",
    titleId: "Daya Sihir yang Dipinjam Akan Ditagih Paksa dengan Sistem Cicilan",
    pageTitle: "Nonton Daya Sihir yang Dipinjam Akan Ditagih Paksa dengan Sistem Cicilan Subtitle Indonesia",
    genre: ["Fantasi", "Seinen"],
    status: "Sedang Tayang",
    tahun: "2026",
    durasi: "24 min",
    tipe: "TV",
    kualitas: "HD",
    totalEpisode: "12 Episode",
    desc: "Seorang pemuda meminjam kekuatan sihir yang luar biasa besar, namun ada harga yang harus dibayar — secara cicilan. Setiap kali menggunakan sihir, tagihannya datang mendekat. Sebuah kisah tentang utang sihir dan perjuangan melawan takdir.",
    sumber: "Muse Indonesia",
    img: "https://i.postimg.cc/9XwxdDtv/Kashita-Maryoku-wa-Revo-Barai-de-Kyousei-Choushuu.jpg",
    channel: "https://www.youtube.com/@MuseIndonesia/search?query=Daya+Sihir+yang+Dipinjam",
    episodes: [
      { ep: 1, title: "EPISODE 01", link: "https://www.youtube.com/watch?v=52eLs22DrAU" },
      { ep: 2, title: "EPISODE 02", link: "https://www.youtube.com/watch?v=IgRgeLUlIA0" },
      { ep: 3, title: "EPISODE 03", link: "https://www.youtube.com/watch?v=DoYhTGEA_Qk" },
      { ep: 4, title: "EPISODE 04", link: "https://www.youtube.com/watch?v=Rc7XAIezEac" },
      { ep: 5, title: "EPISODE 05", link: "https://www.youtube.com/watch?v=V3qn4gfplTU" },
      { ep: 6, title: "EPISODE 06", link: "https://www.youtube.com/watch?v=yPQstKhNnXQ" },
      { ep: 7, title: "EPISODE 07", link: "https://www.youtube.com/watch?v=AB4lEM6PQ80" },
      { ep: 8, title: "EPISODE 08", link: "https://www.youtube.com/watch?v=F7rqCccJ_Xk" },
      { ep: 9, title: "EPISODE 09", link: "https://www.youtube.com/watch?v=rTHK2CV2DR0" },
      { ep: 10, title: "EPISODE 10", link: "https://www.youtube.com/watch?v=Tuf0xvXkxjQ" }
    ]
  }
];

// ==============================================
// KODE TAMPILAN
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
          <span style="background:#8b5cf6; color:white; font-size:0.7rem; padding:3px 10px; border-radius:4px; text-transform:uppercase; letter-spacing:0.5px;">${anime.status}</span>
          <h3 style="margin-top:8px; font-size:1rem; color:#e0e7ff;">${anime.titleJp}</h3>
          <p style="color:#a5b4fc; font-size:0.85rem; margin:4px 0;">${anime.tahun} • ${anime.tipe} • ${anime.durasi}</p>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin:8px 0;">
            ${anime.genre.map(g => `<span style="background:#1e293b; color:#a5b4fc; font-size:0.7rem; padding:2px 8px; border-radius:4px;">${g}</span>`).join('')}
          </div>
          <button style="margin-top:10px; background:linear-gradient(90deg,#7c3aed,#a855f7); color:white; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; font-size:0.9rem; font-weight:500;">▶ Lihat Detail & Tonton</button>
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
      <p style="font-size:0.85rem; color:#6b7280; margin:0;">
        <a href="#" style="color:#8b5cf6; text-decoration:none;">Beranda</a> / 
        <a href="#" style="color:#8b5cf6; text-decoration:none;">Anime</a> / 
        <span style="color:#9ca3af;">${animeTerpilih.titleId}</span>
      </p>
    </div>

    <div style="grid-column:1/-1; display:flex; flex-wrap:wrap; gap:30px; margin-bottom:40px;">
      <div style="flex:0 0 260px;">
        <img src="${animeTerpilih.img}" alt="${animeTerpilih.titleId}" style="width:100%; border-radius:8px; box-shadow:0 8px 24px rgba(0,0,0,0.3);">
      </div>
      <div style="flex:1 1 400px;">
        <span style="display:inline-block; background:#8b5cf6; color:white; font-size:0.75rem; padding:4px 12px; border-radius:4px; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">${animeTerpilih.status}</span>
        <h1 style="font-size:1.8rem; margin:0 0 8px 0; color:#f1f5f9; line-height:1.3;">${animeTerpilih.pageTitle}</h1>
        <p style="color:#9ca3af; font-size:0.95rem; margin-bottom:15px;">${animeTerpilih.titleId}</p>
        
        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:15px; font-size:0.9rem; color:#9ca3af;">
          <span>🎬 ${animeTerpilih.kualitas}</span>
          <span>•</span>
          <span>${animeTerpilih.tipe}</span>
          <span>•</span>
          <span>${animeTerpilih.tahun}</span>
          <span>•</span>
          <span>⏱️ ${animeTerpilih.durasi}</span>
        </div>
        
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px;">
          ${animeTerpilih.genre.map(g => `<span style="background:#2e1065; color:#c4b5fd; font-size:0.8rem; padding:5px 12px; border-radius:4px;">${g}</span>`).join('')}
        </div>
        
        <div style="margin-bottom:25px;">
          <h3 style="font-size:1rem; color:#e0e7ff; margin:0 0 10px 0;">Sinopsis</h3>
          <p style="color:#9ca3af; font-size:0.9rem; line-height:1.7; margin:0;">${animeTerpilih.desc}</p>
          <p style="font-size:0.8rem; color:#6b7280; margin-top:8px;">(Source: ${animeTerpilih.sumber})</p>
        </div>
      </div>
    </div>

    <div style="grid-column:1/-1; margin-bottom:25px;">
      <a href="${animeTerpilih.channel}" target="_blank" style="display:inline-block; background:#ff0000; color:white; padding:10px 24px; border-radius:6px; text-decoration:none; font-weight:500; font-size:0.95rem;">📺 Buka Channel Muse Indonesia</a>
    </div>

    <div style="grid-column:1/-1;">
      <h3 style="font-size:1.1rem; color:#e0e7ff; margin-bottom:15px;">📺 Daftar Episode — Klik untuk Tonton</h3>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:10px;">
        ${animeTerpilih.episodes.map(ep => `
          <a href="${ep.link}" target="_blank" style="display:flex; align-items:center; gap:12px; background:#1e1b4b; padding:12px 16px; border-radius:6px; text-decoration:none; color:inherit; border:1px solid #312e81; transition:all 0.2s;" 
             onmouseover="this.style.background='#2e2767'; this.style.borderColor='#4c43b3'" 
             onmouseout="this.style.background='#1e1b4b'; this.style.borderColor='#312e81'">
            <span style="background:#7c3aed; color:white; min-width:36px; height:36px; display:flex; align-items:center; justify-content:center; border-radius:6px; font-weight:bold; font-size:0.9rem;">${ep.ep}</span>
            <div style="flex:1; min-width:0;">
              <p style="font-weight:500; margin:0; font-size:0.9rem; color:#e0e7ff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${ep.title}</p>
            </div>
            <span style="color:#facc15; font-size:0.85rem;">▶</span>
          </a>
        `).join('')}
      </div>
    </div>
    
    <p style="grid-column:1/-1; text-align:center; color:#6b7280; font-size:0.8rem; margin-top:30px; padding-top:20px; border-top:1px solid #2e2767;">
      🎬 Semua video ditayangkan oleh <strong style="color:#ddd6fe;">Muse Indonesia</strong> di YouTube • Klik akan membuka di tab baru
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
