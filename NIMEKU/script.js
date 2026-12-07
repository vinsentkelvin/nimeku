// Ambil data anime otomatis dari Jikan API
async function ambilAnimeTerbaru() {
  try {
    const res = await fetch('https://api.jikan.moe/v4/seasons/now?limit=12');
    const data = await res.json();
    return data.data.map(anime => ({
      title: anime.title,
      genre: anime.genres?.map(g => g.name).join(', ') || 'Anime',
      rating: anime.score ? anime.score.toFixed(1) + ' ★' : 'N/A',
      desc: anime.synopsis?.substring(0, 80) + '...' || 'Tonton sekarang di Muse Indonesia',
      img: anime.images?.jpg?.image_url || '',
      link: `https://www.youtube.com/@MuseIndonesia/search?query=${encodeURIComponent(anime.title)}`
    }));
  } catch (err) {
    console.log('Error ambil data:', err);
    return [];
  }
}

async function tampilkanAnime() {
  const wadah = document.getElementById('anime-list');
  if (!wadah) return;
  wadah.innerHTML = '<p style="text-align:center;color:#9ca3af;">Memuat anime terbaru...</p>';
  
  const animeList = await ambilAnimeTerbaru();
  wadah.innerHTML = '';
  
  if (animeList.length === 0) {
    wadah.innerHTML = '<p style="text-align:center;color:#9ca3af;">Gagal memuat data. Coba lagi nanti.</p>';
    return;
  }
  
  animeList.forEach(anime => {
    const kartu = document.createElement('div');
    kartu.className = 'anime-card';
    kartu.innerHTML = `
      <a href="${anime.link}" target="_blank" rel="noopener">
        <img src="${anime.img}" alt="${anime.title}" loading="lazy" onerror="this.src='https://picsum.photos/400/560?blur=1'">
        <div class="anime-info">
          <h3>${anime.title}</h3>
          <p style="color:#a5b4fc; font-size:0.85rem;">${anime.genre}</p>
          <p>${anime.desc}</p>
          <p style="margin-top:8px; font-weight:bold;">${anime.rating}</p>
          <p style="color:#34d399; font-size:0.8rem; margin-top:4px;">▶ Muse Indonesia</p>
        </div>
      </a>
    `;
    wadah.appendChild(kartu);
  });
  
  document.getElementById('result-count').textContent = `${animeList.length} anime sedang tayang`;
}

document.addEventListener('DOMContentLoaded', tampilkanAnime);
