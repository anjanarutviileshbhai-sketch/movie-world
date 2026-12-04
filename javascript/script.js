const movies = [

    {
        id: 1,
        name: "Avengers: Endgame",
        year: 2019,
        rating: "8.4/10",
        genre: "Action, Adventure, Sci-Fi",
        director: "Anthony Russo, Joe Russo",
        duration: "3 Hours 1 Minute",
        poster: "assets/avengers.jpg",
        description: "The Avengers assemble once again to reverse the damage caused by Thanos and save the universe."
    },

    {
        id: 2,
        name: "Avatar: The Way of Water",
        year: 2022,
        rating: "7.5/10",
        genre: "Sci-Fi, Adventure",
        director: "James Cameron",
        duration: "3 Hours 12 Minutes",
        poster: "assets/avatar.jpeg",
        description: "Jake Sully and Neytiri protect their family while exploring the oceans of Pandora."
    },

    {
        id: 3,
        name: "Spider-Man: No Way Home",
        year: 2021,
        rating: "8.2/10",
        genre: "Action, Adventure",
        director: "Jon Watts",
        duration: "2 Hours 28 Minutes",
        poster: "assets/spider man.jpeg",
        description: "Peter Parker asks Doctor Strange for help, but a spell creates unexpected problems."
    },

    {
        id: 4,
        name: "The Dark Knight",
        year: 2008,
        rating: "9.0/10",
        genre: "Action, Crime, Drama",
        director: "Christopher Nolan",
        duration: "2 Hours 32 Minutes",
        poster: "assets/the dark knight.jpeg",
        description: "Batman faces the Joker, a criminal mastermind who creates chaos in Gotham City."
    },

    {
        id: 5,
        name: "Titanic",
        year: 1997,
        rating: "7.9/10",
        genre: "Romance, Drama",
        director: "James Cameron",
        duration: "3 Hours 14 Minutes",
        poster: "assets/titanic.jpeg",
        description: "A romantic story of Jack and Rose aboard the legendary Titanic ship."
    },

    {
        id: 6,
        name: "Jurassic World",
        year: 2015,
        rating: "6.9/10",
        genre: "Action, Adventure",
        director: "Colin Trevorrow",
        duration: "2 Hours 4 Minutes",
        poster: "assets/jurrasic world.jpeg",
        description: "A dinosaur theme park faces disaster when a genetically modified dinosaur escapes."
    },

    {
        id: 7,
        name: "Jawan",
        year: 2023,
        rating: "7.0/10",
        genre: "Action, Thriller",
        director: "Atlee",
        duration: "2 Hours 49 Minutes",
        poster: "assets/jawan.jpeg",
        description: "A man takes on a mission to fight corruption and bring justice to society."
    },

    {
        id: 8,
        name: "Chhaava",
        year: 2025,
        rating: "7.3/10",
        genre: "Historical, Action, Drama",
        director: "Laxman Utekar",
        duration: "2 Hours 41 Minutes",
        poster: "assets/chhava.jpeg",
        description: "A historical drama based on the life of Chhatrapati Sambhaji Maharaj."
    },

    {
        id: 9,
        name: "3 Idiots",
        year: 2009,
        rating: "8.4/10",
        genre: "Comedy, Drama",
        director: "Rajkumar Hirani",
        duration: "2 Hours 50 Minutes",
        poster: "assets/3 idiots.jpeg",
        description: "Three engineering students discover friendship, love and the true meaning of success."
    },

    {
        id: 10,
        name: "Dangal",
        year: 2016,
        rating: "8.3/10",
        genre: "Sports, Biography, Drama",
        director: "Nitesh Tiwari",
        duration: "2 Hours 41 Minutes",
        poster: "assets/Dangal.jpeg",
        description: "A former wrestler trains his daughters to become world-class wrestling champions."
    }

];


/* DISPLAY MOVIES */

function showMovies(movieData) {

    const movieList = document.getElementById("movie-list");

    if (!movieList) return;

    movieList.innerHTML = "";

    if (movieData.length === 0) {
        movieList.innerHTML = '<h2 class="no-result">No Movies Found!</h2>';
        return;
    }

    movieData.forEach(movie => {
        const posterSource = movie.poster;

        movieList.innerHTML += `
            <div class="movie-card">

                <a href="./html/movie.html?id=${movie.id}">
                    <img
                        src="${posterSource}"
                        alt="${movie.name}"
                        onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
                    >
                    <div class="image-error" style="display:none;">
                        Image Not Found
                    </div>
                </a>

                <h3>${movie.name}</h3>

                <p>${movie.year} | ⭐ ${movie.rating}</p>

                <a href="./html/movie.html?id=${movie.id}" class="btn">
                    View Details
                </a>

            </div>
        `;

    });

}


/* HOME PAGE AND SEARCH */

const movieList = document.getElementById("movie-list");

if (movieList) {

    const search = document.getElementById("search");

    showMovies(movies);

    if (search) {

        search.addEventListener("input", function () {

            const value = search.value.trim().toLowerCase();

            const filteredMovies = movies.filter(movie =>
                movie.name.toLowerCase().includes(value)
            );

            showMovies(filteredMovies);

        });

    }

}


/* MOVIE DETAILS PAGE */

const details = document.getElementById("movie-details");

if (details) {

    const params = new URLSearchParams(window.location.search);

    const movieId = Number(params.get("id"));

    const movie = movies.find(m => m.id === movieId);

    if (movie) {

        document.title = movie.name + " - Movie World";
        const posterSource = "../" + movie.poster;

        details.innerHTML = `

            <img
                src="${posterSource}"
                alt="${movie.name}"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
            >

            <div class="image-error" style="display:none;">
                Image Not Found
            </div>

            <div class="detail-info">

                <h1>${movie.name}</h1>

                <p><b>Release Year:</b> ${movie.year}</p>

                <p><b>Genre:</b> ${movie.genre}</p>

                <p><b>Director:</b> ${movie.director}</p>

                <p><b>Rating:</b> ⭐ ${movie.rating}</p>

                <p><b>Duration:</b> ${movie.duration}</p>

                <h3>Movie Description</h3>

                <p>${movie.description}</p>

                <a href="./booking.html?id=${movie.id}" class="btn">
                    Book Tickets
                </a>

            </div>
        `;

    } else {

        details.innerHTML = `
            <div class="detail-info">
                <h1>Movie Not Found!</h1>
                <a href="../index.html" class="btn">Back To Home</a>
            </div>
        `;

    }

}