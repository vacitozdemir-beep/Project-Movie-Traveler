// Ayarlar ve TMBD API Anahtarları
// =====================================================================================================================================
const API_KEY = 'd08cb4a2d0a66a291a1f32d625c017a0';
const API_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
// =====================================================================================================================================
// DOM Elementleri Seçme
const app = document.getElementById('app');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
// =====================================================================================================================================
// Uygulamanın Beyni Router Yönlendiri
async function router() {
    const hash = window.location.hash;
    app.innerHTML = '<div class="loader">Yükleniyor...</div>';
    try {
        if(hash.startsWith('#movie/')) {
            const movieId = hash.substring(8);
            await displayMovieDetails(movieId);
        } else if (hash.startsWith('#search/')) {
            const query = decodeURI(hash.substring(8));
            await displaySearchResults(query);
        } else {
            await displayPopularMovies();
        }
    } catch (error) {
        console.error(error);
        app.innerHTML = '<div class="loader">Hata Oluştu. Lütfen tekrar deneyin.</div>';
    }
}
// =====================================================================================================================================
// Sayfa Oluşturma Fonksiyonu
async function displayPopularMovies() {
    const movies = await fetchApi('/movie/popular');
    app.innerHTML = `
        <h2 class="page-title">Popüler Filmler</h2>
        <div class="movie-grid">
            ${movies.results.map(movie => createMovieCard(movie)).join('')}
        </div>
    `;
}
// -------------------------------------------------------------------------------------------------------------------------------------
async function displaySearchResults(query) {
    const movies = await fetchApi('/search/movie', `&query=${query}`);
    app.innerHTML = `
        <h2 class="page-title">Arama Sonucu: "${query}"</h2>
        <div class="movie-grid">
            ${movies.results.map(movie => createMovieCard(movie)).join('')}
        </div>
    `;
}
// -------------------------------------------------------------------------------------------------------------------------------------
async function displayMovieDetails(id) {
    const movie = await fetchApi(`/movie/${id}`);
    const rating = movie.vote_average.toFixed(1);
    app.innerHTML = `
        <div class="movie-details">
            <div class="details-poster">
                <img src="${IMAGE_BASE_URL}${movie.poster_path}" alt="${movie.title}">
            </div>
            <div class="details-info">
                <h1>${movie.title}</h1>
                <p class="rating">⭐️ Puan: ${rating} / 10</p>
                <h3>Özet</h3>
                <p>${movie.overview}</p>
            </div>
        </div>
    `;
}
// =====================================================================================================================================
// Yardımcı Fonksiyonlar
function createMovieCard(movie) {
    const imageUrl = movie.poster_path
        ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://placehold.co/500x750?text=Resim+Yok';
        return `
            <a href="#movie/${movie.id}" class="movie-card">
                <img src="${imageUrl}" alt="${movie.title}">
                <div class="movie-card-body">
                    <h3>${movie.title}</h3>
                    <p>Yayın: ${movie.release_date}</p>
                </div>
            </a>
        `;
}
// =====================================================================================================================================
// API istediği yardımcısı
async function fetchApi(endpoint, extraParams = '') {
    const url = `${API_BASE_URL}${endpoint}?api_key=${API_KEY}&language=tr-TR${extraParams}`;
    const response = await fetch(url);
    if(!response.ok) {
        throw new Error('API isteği başarısız oldu.');
    }
    const data = await response.json();
    return data;
}
// =====================================================================================================================================
// Olay Dinleyiciler (Uygulama Başlatma)
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if(query) {
        window.location.hash = `#search/${query}`;
        searchInput.value = '';
    }
});
document.addEventListener('DOMContentLoaded', router);
window.addEventListener('hashchange', router);
// =====================================================================================================================================