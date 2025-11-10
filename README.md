# MovieExplorer (A Vanilla JS SPA Project)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

MovieExplorer is a modern, single-page application (SPA) for browsing, searching, and discovering movies, built entirely with **Vanilla JavaScript (HTML, CSS, JS)**. It uses [The Movie Database (TMDB)](https://www.themoviedb.org/) API to fetch real-time data and demonstrates client-side routing without any frameworks.

This project was built to practice and showcase advanced JavaScript concepts such as:
* Consuming a protected API (with an API Key)
* Client-Side Routing (using `window.location.hash`)
* Asynchronous JavaScript (Async/Await)
* Dynamic HTML generation (DOM manipulation)

## 📸 Screenshots

| Home Page (Popular Movies) | Movie Detail Page |
| :---: | :---: |
| ![Home Page Screenshot](./docs/home.png) | ![Detail Page Screenshot](./docs/detail.png) |

*(Note: Create a `docs` folder and add your own `home.png` and `detail.png` screenshots for this to display correctly.)*

## ✨ Key Features

* **Single Page Application (SPA):** No page reloads! The app dynamically renders content based on the URL hash.
* **Client-Side Routing:**
    * `#/`: Displays the popular movies (Home Page).
    * `#/search/query`: Displays search results for the `query`.
    * `#/movie/id`: Displays the detailed page for a specific movie `id`.
* **TMDB API Integration:** Fetches and displays up-to-date movie information.
* **Movie Search:** Search for any movie in the TMDB database.
* **Movie Details:** View detailed information, including poster, rating, and overview.

## 🛠️ Technologies Used

* **HTML5** (Semantics)
* **CSS3** (Flexbox, Grid, Responsive Design)
* **Vanilla JavaScript (ES6+)**
    * Async/Await
    * Fetch API
    * `window.location.hash` for Routing
    * DOM Manipulation
* **The Movie Database (TMDB) API**

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* A modern web browser.
* A live internet connection.
* A **TMDB API Key** (This is mandatory).

### Configuration: Adding Your API Key

This project **will not work** without a valid TMDB API key.

1.  **Get your key:**
    * Create a free account on [https://www.themoviedb.org/](https://www.themoviedb.org/).
    * Go to your account **Settings > API**.
    * Request a `v3 auth` API key. The process is free and usually instant.
2.  **Add the key to the project:**
    * Open the `script.js` file.
    * Find the following line at the top of the file:
        ```javascript
        const API_KEY = 'YOUR_API_KEY_HERE';
        ```
    * Replace `'YOUR_API_KEY_HERE'` with the API key you just copied.

### Installation & Running

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/](https://github.com/)[your-github-username]/[repository-name].git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd [repository-name]
    ```
3.  **Open the file:**
    * After adding your API key to `script.js`, simply open the `index.html` file in your web browser. No server or build step is required!

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE) file for details.