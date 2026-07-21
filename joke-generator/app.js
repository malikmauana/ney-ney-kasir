// Joke API endpoints
const JOKE_APIS = {
    random: 'https://v2.jokeapi.dev/joke/Any',
    programming: 'https://v2.jokeapi.dev/joke/Programming',
    knockKnock: 'https://v2.jokeapi.dev/joke/Knock-Knock',
    general: 'https://v2.jokeapi.dev/joke/General'
};

// State
let currentJoke = null;
let jokeHistory = [];
let favorites = [];

// DOM Elements
const getJokeBtn = document.getElementById('getJokeBtn');
const shareBtn = document.getElementById('shareBtn');
const copyBtn = document.getElementById('copyBtn');
const jokeDisplay = document.getElementById('jokeText');
const jokeTypeDisplay = document.getElementById('jokeType');
const loadingSpinner = document.getElementById('loading');
const categorySelect = document.getElementById('category');
const jokeHistoryContainer = document.getElementById('jokeHistory');
const totalJokesDisplay = document.getElementById('totalJokes');
const favoriteCountDisplay = document.getElementById('favoriteCount');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    setupEventListeners();
    updateStats();
});

// Event Listeners
function setupEventListeners() {
    getJokeBtn.addEventListener('click', fetchJoke);
    shareBtn.addEventListener('click', shareJoke);
    copyBtn.addEventListener('click', copyJoke);
    categorySelect.addEventListener('change', fetchJoke);
}

// Fetch Joke
async function fetchJoke() {
    const category = categorySelect.value;
    const apiUrl = category === 'random' || category === 'general' 
        ? JOKE_APIS[category] 
        : category === 'knock-knock' 
            ? JOKE_APIS.knockKnock 
            : JOKE_APIS[category];

    // Show loading
    loadingSpinner.classList.add('active');
    jokeDisplay.innerHTML = '';
    getJokeBtn.disabled = true;

    try {
        const response = await fetch(apiUrl + '?format=json&type=single');
        
        if (!response.ok) {
            throw new Error('Failed to fetch joke');
        }
        
        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.message || 'Failed to get joke');
        }
        
        currentJoke = {
            joke: data.joke,
            type: data.type,
            category: data.category,
            timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        };
        
        displayJoke(currentJoke);
        addToHistory(currentJoke);
        updateStats();
        showToast('Joke loaded! 😄', 'success');
        
    } catch (error) {
        console.error('Error:', error);
        jokeDisplay.innerHTML = `<p>Oops! ${error.message}. Please try again.</p>`;
        showToast('Failed to load joke', 'error');
    } finally {
        loadingSpinner.classList.remove('active');
        getJokeBtn.disabled = false;
    }
}

// Display Joke
function displayJoke(joke) {
    jokeTypeDisplay.textContent = `${joke.category} • ${joke.type}`;
    jokeDisplay.innerHTML = `<p>${joke.joke}</p>`;
}

// Add to History
function addToHistory(joke) {
    jokeHistory.unshift({
        ...joke,
        id: Date.now(),
        isFavorite: false
    });
    
    // Keep only last 20 jokes
    if (jokeHistory.length > 20) {
        jokeHistory.pop();
    }
    
    saveToStorage();
    renderHistory();
}

// Render History
function renderHistory() {
    if (jokeHistory.length === 0) {
        jokeHistoryContainer.innerHTML = '<p class="empty-message">No jokes yet. Get started!</p>';
        return;
    }
    
    jokeHistoryContainer.innerHTML = jokeHistory
        .slice(0, 5)
        .map(joke => `
            <div class="history-item">
                <div class="history-item-text">
                    <strong>${joke.category}</strong><br>
                    ${truncateText(joke.joke, 80)}
                    <br><small style="color: #999;">${joke.timestamp}</small>
                </div>
                <div class="history-item-actions">
                    <button class="history-btn" onclick="toggleFavorite(${joke.id})" title="Favorite">
                        <i class="fas fa-heart" style="color: ${joke.isFavorite ? '#f44336' : '#ccc'};"></i>
                    </button>
                    <button class="history-btn" onclick="copyHistoryJoke('${escapeQuotes(joke.joke)}')" title="Copy">
                        <i class="fas fa-copy"></i>
                    </button>
                </div>
            </div>
        `)
        .join('');
}

// Copy Joke
function copyJoke() {
    if (!currentJoke) {
        showToast('No joke to copy', 'error');
        return;
    }
    
    copyToClipboard(currentJoke.joke);
    showToast('Joke copied to clipboard! 📋', 'success');
}

// Copy History Joke
function copyHistoryJoke(jokeText) {
    copyToClipboard(jokeText);
    showToast('Joke copied! 📋', 'success');
}

// Copy to Clipboard
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }
}

// Share Joke
function shareJoke() {
    if (!currentJoke) {
        showToast('No joke to share', 'error');
        return;
    }
    
    const shareText = `😄 ${currentJoke.joke}\n\nFrom Joke Generator`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Funny Joke',
            text: shareText
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback: Copy to clipboard
        copyToClipboard(shareText);
        showToast('Share text copied to clipboard! 📋', 'success');
    }
}

// Toggle Favorite
function toggleFavorite(jokeId) {
    const joke = jokeHistory.find(j => j.id === jokeId);
    if (joke) {
        joke.isFavorite = !joke.isFavorite;
        saveToStorage();
        renderHistory();
        updateStats();
        showToast(joke.isFavorite ? '❤️ Added to favorites' : '💔 Removed from favorites', 'success');
    }
}

// Update Stats
function updateStats() {
    totalJokesDisplay.textContent = jokeHistory.length;
    const favoriteCount = jokeHistory.filter(j => j.isFavorite).length;
    favoriteCountDisplay.textContent = favoriteCount;
}

// Show Toast
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Utility Functions
function truncateText(text, length) {
    return text.length > length ? text.substring(0, length) + '...' : text;
}

function escapeQuotes(text) {
    return text.replace(/'/g, "\\'").replace(/"/g, '\\"');
}

// Storage
function saveToStorage() {
    localStorage.setItem('jokeHistory', JSON.stringify(jokeHistory));
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

function loadFromStorage() {
    const saved = localStorage.getItem('jokeHistory');
    if (saved) {
        jokeHistory = JSON.parse(saved);
        renderHistory();
    }
}

// Load initial joke on page load
window.addEventListener('load', () => {
    setTimeout(fetchJoke, 500);
});