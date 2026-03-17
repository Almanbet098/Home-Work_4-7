const input = document.getElementById('movieInput');
const btn = document.getElementById('searchBtn');
const movies = document.getElementById('movies');

const searchMovie = async () => {

const name = input.value.trim()

if(!name) return

movies.innerHTML = ''

const response = await fetch(`https://www.omdbapi.com/?apikey=564727fa&s=${name}`);
const data = await response.json();

if(data.Response === "False"){
movies.innerHTML = "<p>Фильм не найден</p>"
return
}

data.Search.forEach(movie => {

const div = document.createElement('div');
div.className = "movie"

div.innerHTML = `
<img src="${movie.Poster}">
<h3>${movie.Title}</h3>
<p>${movie.Year}</p>
`
movies.appendChild(div);

})
}

btn.addEventListener('click', searchMovie)