const quoteContainer = document.getElementById('quote-container');
const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const googlebtn = document.getElementById('google');
const newQuotebtn = document.getElementById('new-quote');
const loader = document.getElementById('loader');

let apiQuotes = [];

// Show loading 
function loading() {
    loader.hidden= false;
    quoteContainer.hidden= true;
}

// Hide loading 
function complete() {
    quoteContainer.hidden= false;
    loader.hidden= true;
}

// Show new quotes
function newQuotes() {
    loading();
    // Pick a random quote form apiQuotes array
    const quote = apiQuotes[Math.floor(Math.random() * apiQuotes.length)];
    // Check if author field is blank and replace it with 'unknown'
    if (!quote.author) {
        authorText.textContent = 'Unknown';
    } else {
        authorText.textContent = quote.author;
    }

    // Check quote length to determine styling
    if (quote.text.length > 120) {
        quoteText.classList.add('long-quote');
    } else {
        quoteText.classList.remove('long-quote');
    }
    // Set quotes, hide loader
    quoteText.textContent= quote.text;
    complete();
}

// Get quotes from API
async function getQuotes() {
    loading();
    const apiUrl = 'https://jacintodesign.github.io/quotes-api/data/quotes.json';
    try {
        const response = await fetch(apiUrl);
        apiQuotes = await response.json();
        newQuotes();
    } catch (error) {

    }
}


// Tweet Quote
function tweetQuote() {
    const googleurl = `https://www.google.com/`;
    window.open(googleurl, '_black');
}

// Event listeners
newQuotebtn.addEventListener('click', newQuotes);
googlebtn.addEventListener('click', tweetQuote);

getQuotes();
// newQuotes();