// ---------- Marcadores (bookmarks.js) ----------
const BOOKMARKS_KEY = "inicio.bookmarks";
const list = document.getElementById("bookmark-list");
const form = document.getElementById("bookmark-form");
const nameInput = document.getElementById("bookmark-name");
const urlInput = document.getElementById("bookmark-url");

function loadBookmarks() {
  try {
    const data = JSON.parse(localStorage.getItem(BOOKMARKS_KEY));
    return Array.isArray(data) ? data : defaultBookmarks();
  } catch {
    return defaultBookmarks();
  }
}

// Algunos marcadores de ejemplo la primera vez
function defaultBookmarks() {
  return [
    { name: "Google", url: "https://www.google.com" },
    { name: "Wikipedia", url: "https://es.wikipedia.org" },
    { name: "GitHub", url: "https://github.com" }
  ];
}

function saveBookmarks(bookmarks) {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
}

function faviconFor(url) {
  // Favicon del sitio vía el servicio de Google
  return `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=32`;
}

function renderBookmarks() {
  const bookmarks = loadBookmarks();
  list.innerHTML = "";
  bookmarks.forEach((bm, i) => {
    const li = document.createElement("li");

    const a = document.createElement("a");
    a.href = bm.url;
    const img = document.createElement("img");
    img.src = faviconFor(bm.url);
    img.alt = "";
    img.loading = "lazy";
    a.appendChild(img);
    a.appendChild(document.createTextNode(bm.name));

    const del = document.createElement("button");
    del.className = "delete-btn";
    del.textContent = "✕";
    del.title = "Eliminar marcador";
    del.addEventListener("click", () => {
      const updated = loadBookmarks();
      updated.splice(i, 1);
      saveBookmarks(updated);
      renderBookmarks();
    });

    li.append(a, del);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let url = urlInput.value.trim();
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  const bookmarks = loadBookmarks();
  bookmarks.push({ name: nameInput.value.trim(), url });
  saveBookmarks(bookmarks);
  renderBookmarks();
  form.reset();
  nameInput.focus();
});

renderBookmarks();
