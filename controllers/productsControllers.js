import { getDBConnection } from '../db/db.js'

export async function getGenres(req, res) {

  try {

    const db = await getDBConnection()

    const genreRows = await db.all('SELECT DISTINCT genre FROM products')
    const genres = genreRows.map(row => row.genre)
    res.json(genres)

  } catch (err) {

    res.status(500).json({error: 'Failed to fetch genres', details: err.message})

  }
}

// ORDER BY cannot use ? placeholders, so only these fixed SQL strings are ever used.
// The user's sort value is just a key to look one up.
const SORT_OPTIONS = {
  price_asc: 'price ASC',
  price_desc: 'price DESC',
  year_asc: 'year ASC',
  year_desc: 'year DESC'
}

export async function getProducts(req, res) {

  try {

    const { genre, search, sort } = req.query

    // Check sort first, so a bad value never reaches the database
    if (sort && !SORT_OPTIONS[sort]) {

      return res.status(400).json({
        error: 'Invalid sort value',
        allowed: Object.keys(SORT_OPTIONS)
      })

    }

    const db = await getDBConnection()

    let query = 'SELECT * FROM products'
    const conditions = []
    const params = []

    if (genre) {

      conditions.push('genre = ?')
      params.push(genre)

    }

    if (search) {

      // Brackets keep the ORs together, because AND is evaluated before OR
      conditions.push('(title LIKE ? OR artist LIKE ? OR genre LIKE ?)')
      const searchPattern = `%${search}%`
      params.push(searchPattern, searchPattern, searchPattern)

    }

    if (conditions.length > 0) {

      query += ' WHERE ' + conditions.join(' AND ')

    }

    if (sort) {

      query += ' ORDER BY ' + SORT_OPTIONS[sort]

    }

    const products = await db.all(query, params)

    res.json(products)


  } catch (err) {

    res.status(500).json({error: 'Failed to fetch products', details: err.message})

  }

}