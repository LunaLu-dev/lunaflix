document.addEventListener("DOMContentLoaded", () => {
  GetMovies();
});

// TODO Add login Screen to disallow unauthrized access
// TODO: Add Support for TV Shows
// TODO: Add Support for Anime for both sub and dub

async function copyToClipboard(url) {
  try {
    var full_url  = "https://cdn.lunalu.xyz" + url;
    await navigator.clipboard.writeText(full_url);
    alert("copied to clipboard")
  } catch (err) {
    console.error('Failed to copy text: ', err);
    alert("Failed to copy url, " + full_url)
  }
}

async function GetMovies() {
  const grid = document.getElementById('grid');
  fetch('https://db.lunaflix.net/?get=movies&p=0')
    .then(response => response.json())
    .then(data => {
      data.forEach((item) => {

        const movie = document.createElement('div');
        movie.classList.add("movie");


        const movie_cover = document.createElement('img');
        movie_cover.src = "https://cdn.lunalu.xyz/J/CO/" + item.cover_id + ".jpeg";


        var movie_title = document.createElement('h1');
        movie_title.innerText = item.name;
        movie.addEventListener('click', async () => {
          await copyToClipboard(item.url);
        })

        movie.appendChild(movie_cover);
        movie.appendChild(movie_title);
        grid.appendChild(movie);

        /*

          Template
           <div class="movie">
              <img src="https://cdn.lunalu.xyz/J/CO/771.jpeg">
              <h1>Title</H1>
          </div>

        */


      })
    })
    .catch(error => console.error('Error:', error));
}

async function SearchMovies() {
  const SearchTerm = document.getElementById('search').value;
  console.log(SearchTerm);
  const grid = document.getElementById('grid');
  grid.innerHTML = '';

  const pathBuilder = "https://db.lunaflix.net/?get=S_movies&p=0&SearchQuery=" + SearchTerm;

  console.log(pathBuilder);

  fetch(pathBuilder)
    .then(response => response.json())
    .then(data => {
      data.forEach((item) => {

        const movie = document.createElement('div');
        movie.classList.add("movie");


        const movie_cover = document.createElement('img');
        movie_cover.src = "https://cdn.lunalu.xyz/J/CO/" + item.cover_id + ".jpeg";


        var movie_title = document.createElement('h1');
        movie_title.innerText = item.name;
        movie.addEventListener('click', async () => {
          await copyToClipboard(item.url);
        })

        movie.appendChild(movie_cover);
        movie.appendChild(movie_title);
        grid.appendChild(movie);

        /*

          Template
           <div class="movie">
              <img src="https://cdn.lunalu.xyz/J/CO/771.jpeg">
              <h1>Title</H1>
          </div>

        */


      })
    })
    .catch(error => console.error('Error:', error));
}


