const animeData = [
  {
    id: "solo-leveling",
    title: "Solo Leveling",
    genre: "Action • Fantasy",
    year: 2024,
    rating: "9.0",
    sinopsis: "Di dunia di mana manusia memiliki kemampuan sihir untuk berburu monster, Sung Jin-Woo adalah hunter terlemah yang bertekad menjadi yang terkuat setelah mendapatkan kekuatan misterius yang tidak dimiliki siapa pun.",
    image: "https://placehold.co/400x560/17142b/ffffff?text=Solo+Leveling",
    watchLinks: {
      "Bstation": "https://www.bstation.com/search?q=Solo+Leveling",
      "Crunchyroll": "https://www.crunchyroll.com/series/G9P9W30R6/solo-leveling"
    }
  },
  {
    id: "demon-slayer",
    title: "Demon Slayer",
    genre: "Action • Adventure • Fantasy",
    year: 2019,
    rating: "9.0",
    sinopsis: "Tanjiro Kamado yang keluarganya dibunuh iblis dan adiknya Nezuko berubah menjadi iblis, berangkat menjadi pembasmi iblis untuk mengembalikan wujud adiknya dan membalas dendam.",
    image: "https://placehold.co/400x560/211414/ffffff?text=Demon+Slayer",
    watchLinks: {
      "Muse Indonesia (YouTube)": "https://www.youtube.com/@MuseIndonesia",
      "Bstation": "https://www.bstation.com/search?q=Demon+Slayer",
      "Crunchyroll": "https://www.crunchyroll.com/series/GY5P48XWY/demon-slayer-kimetsu-no-yaiba"
    }
  },
  {
    id: "attack-on-titan",
    title: "Attack on Titan",
    genre: "Action • Drama • Fantasy",
    year: 2013,
    rating: "9.1",
    sinopsis: "Manusia hidup di dalam tiga tembok besar untuk berlindung dari para Titan. Ketika tembok luar hancur, Eren Jaeger berjanji akan memusnahkan semua Titan.",
    image: "https://placehold.co/400x560/202020/ffffff?text=Attack+on+Titan",
    watchLinks: {
      "Bstation": "https://www.bstation.com/search?q=Attack+on+Titan",
      "Crunchyroll": "https://www.crunchyroll.com/series/GYQ487XEY/attack-on-titan"
    }
  },
  {
    id: "frieren",
    title: "Frieren: Beyond Journey's End",
    genre: "Adventure • Fantasy • Drama",
    year: 2023,
    rating: "9.3",
    sinopsis: "Petualangan penyihir elf Frieren yang menempuh perjalanan untuk memahami lebih dalam arti kehidupan dan perasaan manusia setelah pahlawan mengalahkan Raja Iblis.",
    image: "https://placehold.co/400x560/172334/ffffff?text=Frieren",
    watchLinks: {
      "Muse Indonesia (YouTube)": "https://www.youtube.com/@MuseIndonesia",
      "Bstation": "https://www.bstation.com/search?q=Frieren",
      "Crunchyroll": "https://www.crunchyroll.com/series/GG5H5XQED/frieren-beyond-journeys-end"
    }
  },
  {
    id: "one-piece",
    title: "One Piece",
    genre: "Adventure • Action • Comedy",
    year: 1999,
    rating: "9.0",
    sinopsis: "Monkey D. Luffy dan kru Topi Jerami berlayar di Grand Line untuk menemukan harta legendaris 'One Piece' dan menjadi Raja Bajak Laut.",
    image: "https://placehold.co/400x560/182b40/ffffff?text=One+Piece",
    watchLinks: {
      "Bstation": "https://www.bstation.com/search?q=One+Piece",
      "Crunchyroll": "https://www.crunchyroll.com/series/GN95JG926/one-piece"
    }
  },
  {
    id: "jujutsu-kaisen",
    title: "Jujutsu Kaisen",
    genre: "Action • Supernatural • School",
    year: 2020,
    rating: "8.8",
    sinopsis: "Yuji Itadori menelan jari kutukan dan terjun ke dunia jujutsu untuk melindungi orang lain dan mengumpulkan seluruh bagian roh kutukan tersebut.",
    image: "https://placehold.co/400x560/24172e/ffffff?text=Jujutsu+Kaisen",
    watchLinks: {
      "Muse Indonesia (YouTube)": "https://www.youtube.com/@MuseIndonesia",
      "Bstation": "https://www.bstation.com/search?q=Jujutsu+Kaisen",
      "Crunchyroll": "https://www.crunchyroll.com/series/GK8QEWP0R/jujutsu-kaisen"
    }
  },
  {
    id: "spy-x-family",
    title: "Spy x Family",
    genre: "Comedy • Action • Slice of Life",
    year: 2022,
    rating: "8.5",
    sinopsis: "Seorang mata-mata harus membentuk keluarga palsu untuk misi rahasia — tanpa tahu bahwa istrinya adalah pembunuh bayaran dan anak angkatnya pembaca pikiran.",
    image: "https://placehold.co/400x560/26352a/ffffff?text=Spy+x+Family",
    watchLinks: {
      "Muse Indonesia (YouTube)": "https://www.youtube.com/@MuseIndonesia",
      "Bstation": "https://www.bstation.com/search?q=Spy+x+Family",
      "Crunchyroll": "https://www.crunchyroll.com/series/G9Q5W3DPN/spy-x-family"
    }
  },
  {
    id: "your-name",
    title: "Your Name",
    genre: "Romance • Fantasy • Drama",
    year: 2016,
    rating: "8.9",
    sinopsis: "Seorang pemuda di kota dan gadis di desa secara misterius saling bertukar tubuh. Ketika mereka akhirnya ingin bertemu, sebuah bintang jatuh mengubah segalanya.",
    image: "https://placehold.co/400x560/26334a/ffffff?text=Your+Name",
    watchLinks: {
      "Netflix": "https://www.netflix.com/title/80175095",
      "Crunchyroll": "https://www.crunchyroll.com/series/GHEQ0W5RW/your-name"
    }
  },
  {
    id: "violet-evergarden",
    title: "Violet Evergarden",
    genre: "Drama • Fantasy • Slice of Life",
    year: 2018,
    rating: "8.9",
    sinopsis: "Setelah perang berakhir, Violet Evergarden, seorang mantan prajurit, berjuang untuk memahami makna kata-kata terakhir yang diucapkan orang yang ia cintai: 'Aku mencintaimu.'",
    image: "https://placehold.co/400x560/29374b/ffffff?text=Violet+Evergarden",
    watchLinks: {
      "Netflix": "https://www.netflix.com/title/80210269"
    }
  }
];

const animeList = document.getElementById("anime-list");
const searchInput = document.getElementById("search-anime");
const genreFilter = document.getElementById("genre-filter");
const resultCount = document.getElementById("result-count");

function displayAnime(anime) {
  if (!animeList) return;
  
  if (anime.length === 0) {
    animeList.innerHTML = '<p class="empty-message">Anime tidak ditemukan. Coba judul lain.</p>';
  } else {
    animeList.innerHTML = anime.map(item => `
      <article class="anime-card">
        <a href="detail.html?id=${encodeURIComponent(item.id)}">
          <img
            src="${item.image}"
            alt="Poster ${item.title}"
            loading="lazy"
          >
          <div class="anime-info">
            <h3>${item.title}</h3>
            <p>${item.genre} • ${item.year}</p>
            <p class="anime-rating">★ ${item.rating}</p>
          </div>
        </a>
      </article>
    `).join("");
  }
  
  if (resultCount) {
    resultCount.textContent = `${anime.length} anime ditemukan`;
  }
}

function filterAnime() {
  const keyword = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;
  
  const filtered = animeData.filter(item => {
    const matchesTitle = item.title.toLowerCase().includes(keyword);
    const matchesGenre = genre === "all" || item.genre.includes(genre);
    return matchesTitle && matchesGenre;
  });
  
  displayAnime(filtered);
}

if (searchInput && genreFilter) {
  searchInput.addEventListener("input", filterAnime);
  genreFilter.addEventListener("change", filterAnime);
}

displayAnime(animeData);
