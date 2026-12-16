document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById('grid');

  var movie = document.createElement('div');
  movie.className = 'movie';
  var movie_cover = document.createElement('img');
  movie_cover.src = "https://cdn.lunalu.xyz/J/CO/771.jpeg"

  movie.appendChild(movie_cover);
  grid.appendChild(movie);

  /*

  Template
   <div class="movie">
    <img src="https://cdn.lunalu.xyz/J/CO/771.jpeg">
  </div>
  * */
});


