# Spiral Sounds 🎵

An online vinyl record store where users can browse records, search, filter by genre and sort by price or year.

Built with **Node.js, Express and SQLite** on the backend and **plain JavaScript, HTML and CSS** on the frontend.

![Spiral Sounds screenshot](docs/screenshot.png)

---

## Features

- Browse all vinyl records
- **Live search** by title, artist or genre (results update as you type)
- **Filter by genre** using a dropdown
- **Search and genre filter work together** (e.g. indie records matching "glow")
- **Sort** by price or year (ascending or descending)
- Friendly **"No records found"** message when nothing matches
- **SQL injection protection** with parameterised queries and a whitelist for sorting

---

## What I added beyond the course

This project started as a [Scrimba](https://scrimba.com) course project. I then added these improvements myself:

1. **Combined search + genre filtering**
   The original version used `if / else if`, so only one filter worked at a time. I changed the backend to build the `WHERE` clause from a list of conditions joined with `AND`, and updated the frontend so one `applyFilters()` function always sends all current filters.

2. **Sorting with a whitelist**
   Added a `?sort=` option (`price_asc`, `price_desc`, `year_asc`, `year_desc`). SQL `ORDER BY` cannot use `?` placeholders, so each allowed value maps to a fixed SQL string. User input never goes directly into the SQL, and invalid values return a **400 Bad Request** with the list of allowed values.

3. **Empty state message**
   Shows "No records found" instead of a blank page when no records match.

---

## Tech stack

| Part | Technology |
|---|---|
| Backend | Node.js, Express |
| Database | SQLite (`sqlite`, `sqlite3`) |
| Frontend | HTML, CSS, vanilla JavaScript |

---

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | All records |
| GET | `/api/products?genre=rock` | Records in one genre |
| GET | `/api/products?search=glow` | Records whose title, artist or genre contains the text |
| GET | `/api/products?sort=price_asc` | Sorted records (`price_asc`, `price_desc`, `year_asc`, `year_desc`) |
| GET | `/api/products?genre=indie&search=glow&sort=price_desc` | Filters and sorting combined |
| GET | `/api/products/genres` | List of all genres |

Invalid sort example:

```
GET /api/products?sort=name
→ 400 { "error": "Invalid sort value", "allowed": ["price_asc", "price_desc", "year_asc", "year_desc"] }
```

---

## How to run it

1. Install [Node.js](https://nodejs.org).
2. Clone this repository and open the folder in a terminal.
3. Install the packages:
   ```
   npm install
   ```
4. Start the server:
   ```
   npm start
   ```
5. Open **http://localhost:8000** in your browser.

The repository already includes `database.db` with 10 sample records.

### Rebuilding the database (optional)

```
node createTable.js   # creates the products table
node seedTable.js     # inserts the sample records from data.js
node logTable.js      # prints the table in the terminal
```

Note: running `seedTable.js` again adds the records a second time, so delete `database.db` first if you want a clean start.

---

## Project structure

```
server.js                           Starts Express, serves the frontend and API
routes/products.js                  Maps URLs to controller functions
controllers/productsControllers.js  Builds safe SQL queries and returns JSON
db/db.js                            Opens the SQLite database
createTable.js / seedTable.js       Database setup scripts
public/                             Frontend (HTML, CSS, JS, images)
```

---

## Credits

Based on a course project from the [Scrimba](https://scrimba.com) Backend Development Path by Tom Chant. Improvements listed above are my own.

**Yuvitha Suresh**: [LinkedIn](https://www.linkedin.com/in/yuvitha-suresh-a890591b8/) · [GitHub](https://github.com/Yuvitha)
