document.addEventListener("DOMContentLoaded", () => {
  GetMovies(0);
  window.sessionStorage.setItem("page", "0");
});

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

function Forward(){
  let current_pg = parseInt(window.sessionStorage.getItem("page"));
  current_pg = current_pg + 1;
  window.sessionStorage.setItem("page", current_pg.toString());
  let page_id_numb = current_pg + 1
  document.getElementById("page_id").innerHTML = "page " + page_id_numb.toString();
  GetMovies(current_pg);
}

//TODO: Fix Back Button
function Back(){
  let current_pg = parseInt(window.sessionStorage.getItem("page"));
  current_pg = current_pg - 1;
  let page_id_numb = current_pg + 1
  document.getElementById("page_id").innerHTML = "page " + page_id_numb.toString();
  GetMovies(current_pg);
}

async function GetMovies(page) {
  const grid = document.getElementById('grid');
  const call = "https://db.lunaflix.net/?get=movies&p=" + page;
  grid.innerHTML = '';
  fetch(call)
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



