const FLIXX = {
    apiBaseURL: 'https://api.themoviedb.org/3',
    apiBearerToken: '',
    currentPage: window.location.pathname
};


// FUNCTIONS
const highlightActiveNavLink = () => {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link) => {
        if (link.getAttribute('href') === FLIXX.currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
};

const getPopularMovies = async () => {
    const data = await fetchAPIData('/movie/popular');
    const moviesArray = data.results;
    
    moviesArray.forEach((movieObj) => {
        const movieEl = document.createElement('div');
        movieEl.classList.add('card');

        const posterPath = movieObj.poster_path
            ? `https://image.tmdb.org/t/p/w500${movieObj.poster_path}`
            : '/images/no-image.jpg';

        movieEl.innerHTML = `
            <a href="movie-details.html?id=${movieObj.id}">
                <img
                src="${posterPath}"
                class="card-img-top"
                alt="${movieObj.title}"
                />
            </a>

            <div class="card-body">
                <h5 class="card-title">${movieObj.title}</h5>
                <p class="card-text">
                    <small class="text-muted">Release: ${movieObj.release_date}</small>
                </p>
            </div>`;

        document.querySelector('#popular-movies').appendChild(movieEl);
    });
};

const getPopularShows = async () => {
    const data = await fetchAPIData('/tv/popular');
    const showsArray = data.results;
    
    showsArray.forEach((showObj) => {
        const showEl = document.createElement('div');
        showEl.classList.add('card');

        const posterPath = showObj.poster_path
            ? `https://image.tmdb.org/t/p/w500${showObj.poster_path}`
            : '/images/no-image.jpg';

        showEl.innerHTML = `
            <a href="movie-details.html?id=${showObj.id}">
                <img
                src="${posterPath}"
                class="card-img-top"
                alt="${showObj.name}"
                />
            </a>

            <div class="card-body">
                <h5 class="card-title">${showObj.name}</h5>
                <p class="card-text">
                    <small class="text-muted">Air Date: ${showObj.first_air_date}</small>
                </p>
            </div>`;

        document.querySelector('#popular-shows').appendChild(showEl);
    });
};

const fetchAPIData = async (endpoint, method = 'GET') => {
    const options = {
        method,
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${FLIXX.apiBearerToken}`
        }
    };

    showSpinner();
    const response = await fetch(`${FLIXX.apiBaseURL}/${endpoint}?language=en-US`, options);
    const data = await response.json();
    hideSpinner();

    return data;
};

const showSpinner = () => {
    document.querySelector('.spinner').classList.add('show');
};

const hideSpinner = () => {
    document.querySelector('.spinner').classList.remove('show');
};

const init = () => {

    // Router
    switch (FLIXX.currentPage) {
        case '/':
        case '/index.html':
            console.log('Home');
            getPopularMovies();
            break;

        case '/shows.html':
            console.log('Shows');
            getPopularShows();
            break;

        case '/movie-details.html':
            console.log('Movie Details');
            break;
        
        case '/tv-details.html':
            console.log('TV Details');
            break;
        
        case '/search.html':
            console.log('Search');
            break;
    }

    highlightActiveNavLink();
};

document.addEventListener('DOMContentLoaded', init);