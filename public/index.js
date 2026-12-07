// ===== Menu Toggle =====
const toggle = document.querySelector('.menu-toggle')
const menu = document.querySelector('.header-menu')

toggle.addEventListener('click', () => {
  menu.classList.toggle('open')
})

// ===== Product Fetching =====

async function getProducts(filters = {}) {
  const queryParams = new URLSearchParams(filters)
  const res = await fetch(`/api/products?${queryParams}`)
  return await res.json()
}

// ===== Product Rendering =====

function renderProducts(products) {
  const albumsContainer = document.getElementById('products-container')

  if (products.length === 0) {
    albumsContainer.innerHTML = '<p class="no-results">No records found. Try a different search or genre.</p>'
    return
  }

  const cards = products.map((album) => {
    return `
      <div class="product-card">
        <img src="./images/${album.image}" alt="${album.title}">
        <h2>${album.title}</h2>
        <h3>${album.artist}</h3>
        <p>$${album.price}</p>
        <button class="add-btn">Add to Cart</button>
        <p class="genre-label">${album.genre}</p>
      </div>
    `
  }).join('')

  albumsContainer.innerHTML = cards
}

// ===== Initial Load =====

/**
 * Fetches and displays all products on initial page load.
 */
async function init() {
  populateGenreSelect()
  const products = await getProducts()
  renderProducts(products)
}

init()

// ===== Genre Dropdown =====

/**
 * Populates the genre dropdown with available genres from the API.
 */
async function populateGenreSelect() {
  const res = await fetch('/api/products/genres')
  const genres = await res.json() // expects an array of genres as strings: ['rock', 'pop', ...]
  const select = document.getElementById('genre-select')

  genres.forEach(genre => {
    const option = document.createElement('option')
    option.value = genre
    option.textContent = genre
    select.appendChild(option)
  })
}

// ===== Filter Handling =====

/**
 * Reads the search box, genre dropdown and sort dropdown,
 * then fetches and renders products matching all of them together.
 */
async function applyFilters() {
  const search = document.getElementById('search-input').value.trim()
  const genre = document.getElementById('genre-select').value
  const sort = document.getElementById('sort-select').value

  const filters = {}
  if (search) filters.search = search
  if (genre) filters.genre = genre
  if (sort) filters.sort = sort

  const products = await getProducts(filters)
  renderProducts(products)
}

// ===== Event Listeners =====

document.getElementById('search-input').addEventListener('input', () => {
  applyFilters()
})

// stop 'enter' from reloading the page
document.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault()
  applyFilters()
})

document.getElementById('genre-select').addEventListener('change', () => {
  applyFilters()
})

document.getElementById('sort-select').addEventListener('change', () => {
  applyFilters()
})
