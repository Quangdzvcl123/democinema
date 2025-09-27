// Import API key từ demo config
import { TMDB_API_KEY, formatDate, formatRating, getImageUrl, truncateText } from "./demo-config.js";

// Các element DOM
const loadingEl = document.getElementById('loading');
const moviesContainerEl = document.getElementById('movies-container');
const moviesGridEl = document.getElementById('movies-grid');
const errorEl = document.getElementById('error');

// Function để hiển thị loading

// Function để hiển thị dữ liệu
function showMovies(movies) {
    loadingEl.style.display = 'none';
    moviesContainerEl.style.display = 'block';
    errorEl.style.display = 'none';
    
    // Tạo HTML cho từng phim
    const moviesHTML = movies.map(movie => `
        <div class="movie-card">
            <img 
                src="${getImageUrl(movie.poster_path, 'w300')}" 
                alt="${movie.title}"
                onerror="this.src='./assets/default-poster.png'"
            />
            <div class="movie-info">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-rating">⭐ ${formatRating(movie.vote_average)}/10</div>
                <div class="movie-year">${formatDate(movie.release_date)}</div>
                <div class="movie-overview">${truncateText(movie.overview, 100)}</div>
            </div>
        </div>
    `).join('');
    
    // Chèn HTML vào DOM
    moviesGridEl.innerHTML = moviesHTML;
}

// Function để lấy dữ liệu từ API
async function fetchMovies() {
    try {
        console.log('🔄 Bắt đầu lấy dữ liệu từ API...');
        
        const response = await fetch(
            `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}`
        );
        
        console.log('📡 Response status:', response.status);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('📊 Dữ liệu nhận được:', data);
        
        // Kiểm tra dữ liệu
        if (!data.results || !Array.isArray(data.results)) {
            throw new Error('Dữ liệu không hợp lệ');
        }
        
        console.log(`✅ Lấy được ${data.results.length} phim`);
        return data.results;
        
    } catch (error) {
        console.error('❌ Lỗi khi lấy dữ liệu:', error);
        throw error;
    }
}

// Function chính để chạy ứng dụng
async function initApp() {
    try {
        
        // Lấy dữ liệu từ API
        const movies = await fetchMovies();
        
        // Hiển thị dữ liệu
        showMovies(movies);
        
        console.log('🎉 Ứng dụng đã chạy thành công!');
        
    } catch (error) {
        console.error('💥 Lỗi trong ứng dụng:', error);
        showError(error.message);
    }
}

// Chạy ứng dụng khi trang load xong
document.addEventListener('DOMContentLoaded', initApp);

// Export để có thể sử dụng ở nơi khác
export { fetchMovies, showMovies };
