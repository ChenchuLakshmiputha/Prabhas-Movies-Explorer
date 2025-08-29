const prabhasMovies = [
      {title:"Eeswar",year:"2002",genre:"Drama",rating:"5.4",plot:"A young man seeks revenge.",poster:"https://sund-images.sunnxt.com/35327/1000x1500_41a2e65c-5288-40c7-89ea-3a7511214fae.jpg",trailer:"https://youtu.be/gTA9ghC4ehs?si=Ry1bGMBipRDMcHdg"},
      {title:"Raghavendra",year:"2003",genre:"Drama",rating:"4.8",plot:"A man becomes a spiritual leader.",poster:"https://i.pinimg.com/736x/ab/2d/b7/ab2db793f11a4bf91fcc9303e00a9ba6.jpg",trailer:"https://youtu.be/fGqcT2HULSM?si=zgsGtk-0LjB6z2-4"},
      {title:"Varsham",year:"2004",genre:"Romance/Action",rating:"7.3",plot:"A love story against all odds.",poster:"https://images.filmibeat.com/ph-big/2025/04/prabhas-cult-classic-varsham-set-for-a-grand-4k-re-release1744695024_4.jpg",trailer:"https://youtu.be/iZ5NXbxrOGc?si=e7vj2OaKq_ahdKR6"},
      {title:"Adavi Ramudu",year:"2004",genre:"Action",rating:"5.2",plot:"Fighting corrupt landlord.",poster:"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjJ_WlMDYN6csDYKse5F804fjWnce5aKoHohDl4sIhIF3a5VI-gSKjfCG1QuMc413WJKQLQYZBzcPPuaMwP-tdO9h5nkts5jADogaY1zozyR_XBavioXemzPpXTGizXk73l4g4rsMzZRPZN/s1600/adavi-ramudu.jpg",trailer:"https://youtu.be/SZ0wGzc3Spg?si=OpnQX9R8jJ4qUDIx"},
      {title:"Chatrapathi",year:"2005",genre:"Action/Drama",rating:"7.6",plot:"A man separated from his mother grows up fighting for justice.",poster:"https://m.media-amazon.com/images/S/pv-target-images/44e24e2c8b66b2f314937148bd4218286ab346421ae7eb38eb1aeef8a80d03d0.jpg",trailer:"https://youtu.be/niYE3MDSd2w?si=IMsnBUGXmbjXqFqR"},
      {title:"Pournami",year:"2006",genre:"Drama",rating:"5.3",plot:"Classical dancer confronts her past.",poster:"https://i.pinimg.com/736x/7f/25/bc/7f25bcb985f9a3a75eb727db35f203e6.jpg",trailer:"https://youtu.be/zuBLiOpomnQ?si=HbOr6WxAbpsm8OJM"},
      {title:"Yogi",year:"2007",genre:"Action",rating:"5.1",plot:"Redemption story.",poster:"https://m.media-amazon.com/images/M/MV5BMGViMjU0NTQtYjEyMi00YjM1LTk0YTYtNzUwYzA3MzI1M2FhXkEyXkFqcGc@._V1_.jpg",trailer:"https://youtu.be/7xZu3hSjRWY?si=md4IkcmtJiYCAppy"},
      {title:"Munna",year:"2007",genre:"Action/Romance",rating:"5.4",plot:"Student leader fights corruption.",poster:"https://static.toiimg.com/photo/2152904.cms?imgsize=18699",trailer:"https://youtu.be/Lre1t5C0PTE?si=IPpZyh7h_H2nneO5"},
      {title:"Bujjigaadu",year:"2008",genre:"Action/Comedy",rating:"5.5",plot:"Romantic comedy in Chennai.",poster:"https://m.media-amazon.com/images/S/pv-target-images/06ef0ee912ffbe0a6a817341aa5dd73bff1dc4d60c469a72b9cae14b90ce3b5f.jpg",trailer:"https://youtu.be/H8yaV6QCjio?si=cF8RNluoCTlj-XZ-"},
      {title:"Billa",year:"2009",genre:"Action/Thriller",rating:"7.0",plot:"Stylish action thriller.",poster:"https://i.pinimg.com/1200x/dc/4d/9f/dc4d9fcbcfaaa7beb2bd9aba3d87272f.jpg",trailer:"https://youtu.be/1qM4yQhWr0A?si=KfpdsrJkGzzIktPI"},
      {title:"Ek Niranjan",year:"2009",genre:"Action",rating:"5.0",plot:"Action thriller.",poster:"https://m.media-amazon.com/images/S/pv-target-images/d94ff374675f75a210afb08583f5195cb62435365403b345fe57b60a9550fbf5.jpg",trailer:"https://youtu.be/1xXUpNdMIqo?si=fmPZdNTlTrsZ1Kn3"},
      {title:"Darling",year:"2010",genre:"Romance/Drama",rating:"7.2",plot:"Romantic comedy-drama.",poster:"https://i.pinimg.com/736x/7a/b1/67/7ab1672ecaa29413b366df0f9dab3bb9.jpg",trailer:"https://youtu.be/t8HVxmysPC4?si=yMSvO5_SEI71mv-U"},
      {title:"Mr. Perfect",year:"2011",genre:"Romance/Comedy",rating:"7.1",plot:"A man learns compromise in love.",poster:"https://i1.sndcdn.com/artworks-000302148747-8wtuwj-t500x500.jpg",trailer:"https://youtu.be/KoLsNVB6t_c?si=4z_OrLark9NaLYx2"},
      {title:"Rebel",year:"2012",genre:"Action",rating:"5.0",plot:"Action-packed revenge story.",poster:"https://files.prokerala.com/movies/pics/800/movie-wallpapers-13968.jpg",trailer:"https://youtu.be/ezfx094p3lE?si=1fX4UGgXtYS5fdsq"},
      {title:"Mirchi",year:"2013",genre:"Action/Drama",rating:"7.3",plot:"Returning to reform feuding families.",poster:"https://img1.hotstarext.com/image/upload/f_auto/sources/r1/cms/prod/9691/1369691-i-a738269bbdd5",trailer:"https://youtu.be/I5cJMydo5Hc?si=6qfyFBeBbhYZd5IP"},
      {title:"Baahubali: The Beginning",year:"2015",genre:"Epic/Action",rating:"8.0",plot:"A man discovers his royal heritage.",poster:"https://i.pinimg.com/736x/2a/71/e9/2a71e942ac8418075f6cf82eb5f15574.jpg",trailer:"https://youtu.be/VbzJGQ0KwV8?si=hYpNC4BL1bE69EXW"},
      {title:"Baahubali 2: The Conclusion",year:"2017",genre:"Epic/Action",rating:"8.2",plot:"Shiva discovers his legacy.",poster:"https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2017/01/baahubali-2-em-1485422855.jpg",trailer:"https://youtu.be/qD-6d8Wo3do?si=mDdRNaqXJZVxBnOf"},
      {title:"Saaho",year:"2019",genre:"Action/Thriller",rating:"5.0",plot:"Undercover cop fights criminals.",poster:"https://www.bollywoodhungama.com/wp-content/uploads/2019/04/glamourjagat_56487627_354879008475481_3249161537241950876_n.jpg",trailer:"https://youtu.be/HNnt00swZ5Q?si=9R5VXcDfimGAlJEb"},
      {title:"Radhe Shyam",year:"2022",genre:"Romance/Drama",rating:"5.2",plot:"A palmist meets love he cannot foresee.",poster:"https://w0.peakpx.com/wallpaper/341/573/HD-wallpaper-radhe-shyam-2022-movie-and-stills-radheshyam.jpg",trailer:"https://youtu.be/mUDZdBop9gU?si=0ZAjP530Bj1eRhHX"},
      {title:"Adipurush",year:"2023",genre:"Mythological",rating:"3.4",plot:"Retelling of Ramayana.",poster:"https://resizing.flixster.com/dcYBcKQSuyRBhH4PjFsahv8EwUA=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzdmZmE2ZjMyLTMyNzAtNDZmZS05NzMxLWQ4NTMxNmJiYTJkZi5qcGc=",trailer:"https://youtu.be/e3ew7YUeeQc?si=3ymN9ni-TMnea_9Y"},
      {title:"Salaar: Part 1 – Ceasefire",year:"2023",genre:"Action/Thriller",rating:"6.6",plot:"Man fights criminal empire.",poster:"https://wallpapers.com/images/hd/salaar-movie-character-pose-z80du9ozxjyb8vql.jpg",trailer:"https://youtu.be/4GPvYMKtrtI?si=T3jF8G60vw-lRMdu"},
      {title:"Kalki 2898 AD",year:"2024",genre:"Sci-Fi/Action",rating:"7.1",plot:"Futuristic science fiction.",poster:"https://images.filmibeat.com/img/popcorn/fan_images/movie/9647/prabhas-kalki-2898-ad-photos-images-87487.jpg",trailer:"https://youtu.be/y1-w1kUGuz8?si=X5QCjAA4UAzt56ho"},
      {title:"Kannappa",year:"2025",genre:"Mythological",rating:"6.2",plot:"Historical legend story.",poster:"https://is.zobj.net/image-server/v1/images?r=ZcaY7S75L_AHbDUknNssL0-7C87QF1Sp1kchqKZYsWPQfvz_IvvUBwvkLaDcvkrRUB1WtGtG5ZQzy96Sx46xrEmdxbqzzU2MxyhsaAoMFdUa71qLtOf3uYpaNhCi2cBUsxpP_zaWw4x3ke7fcSyavGu5b1lj6fX_PwcT7GL_oVvTShDZhOU1e2YMmfkJqEkLPxD9O4OloAICtJaJfDWYS2NKttjiK3ChSsx5fIAu5yQQnG4ExtS_E_6wOj4",trailer:"https://youtu.be/JOj8zgit808?si=7GTTKgTHxES7fhzw"},
      {title:"The Raja Saab",year:"2025",genre:"Horror/Comedy",rating:"N/A",plot:"Upcoming film.",poster:"https://www.telugubulletin.com/wp-content/uploads/2024/10/WALK-POSTER-TWITTER-WWM-696x1044.jpg",trailer:"https://youtu.be/NZbmcl0QUaU?si=HCFA-iSYVf9OXGVL"}
    ];

    const searchInput = document.getElementById("searchInput");
    const results = document.getElementById("results");
    const allMoviesBtn = document.getElementById("allMoviesBtn");
    const watchlistBtn = document.getElementById("watchlistBtn");

    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    let currentTab = "all";

    function displayMovies(movies) {
      results.innerHTML = "";
      if (movies.length === 0) {
        results.innerHTML = `<p style="grid-column:1/-1;text-align:center;">No movies found 😢</p>`;
        return;
      }
      movies.forEach(movie => {
        const inWatchlist = watchlist.some(m => m.title === movie.title);
        results.innerHTML += `
          <div class="movie-card">
            <div class="movie-poster">
              <img src="${movie.poster}" alt="${movie.title}">
            </div>
            <div class="movie-info">
              <h3>${movie.title} (${movie.year})</h3>
              <p><b>Genre:</b> ${movie.genre}</p>
              <p><b>Plot:</b> ${movie.plot}</p>
              <p class="rating">⭐ ${movie.rating}</p>
              <button class="add-btn" onclick="toggleWatchlist('${movie.title}')">
                ${inWatchlist ? "✅ Added" : "➕ Add to Watchlist"}
              </button>
              <button class="trailer-btn" onclick="watchTrailer('${movie.trailer}')">▶ Watch Trailer</button>
            </div>
          </div>
        `;
      });
    }

    function toggleWatchlist(title) {
      const movie = prabhasMovies.find(m => m.title === title);
      const exists = watchlist.some(m => m.title === title);
      if (exists) watchlist = watchlist.filter(m => m.title !== title);
      else watchlist.push(movie);
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
      displayMovies(currentTab === "all" ? prabhasMovies : watchlist);
    }

    function watchTrailer(url) {
      window.open(url, "_blank");
    }

    searchInput.addEventListener("keyup", function() {
      const query = searchInput.value.toLowerCase();
      const data = currentTab === "all" ? prabhasMovies : watchlist;
      displayMovies(data.filter(movie => movie.title.toLowerCase().includes(query)));
    });

    allMoviesBtn.addEventListener("click", () => {
      currentTab = "all";
      allMoviesBtn.classList.add("active");
      watchlistBtn.classList.remove("active");
      displayMovies(prabhasMovies);
    });

    watchlistBtn.addEventListener("click", () => {
      currentTab = "watchlist";
      watchlistBtn.classList.add("active");
      allMoviesBtn.classList.remove("active");
      displayMovies(watchlist);
    });

    displayMovies(prabhasMovies);