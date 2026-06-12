let allManga = [];

const emojis = { "Action": "⚔️", "Adventure": "🌊", "Dark Fantasy": "🔥" };

async function loadManga() {
  const res = await fetch('manga.json');
  allManga = await res.json();
  render(allManga);
}

function render(list) {
  const grid = document.getElementById('manga-grid');
  document.getElementById('count').textContent = `${list.length} ta manga`;

  grid.innerHTML = list.map(m => `
    <div class="card" onclick="openModal(${m.id})">
      <div class="card-cover">
        ${emojis[m.genre] || '📖'}
      </div>
      <div class="card-info">
        <div class="card-title">${m.title}</div>
        <div class="card-meta">
          <span>${m.genre}</span>
          <span class="rating">⭐ ${m.rating}</span>
        </div>
        <span class="badge ${m.status === 'Davom etmoqda' ? 'badge-ongoing' : 'badge-done'}">
          ${m.status}
        </span>
      </div>
    </div>
  `).join('');
}

function openModal(id) {
  const m = allManga.find(x => x.id === id);
  document.getElementById('modal-body').innerHTML = `
    <div class="modal-manga">
      <div class="cover-placeholder">${emojis[m.genre] || '📖'}</div>
      <div class="modal-info">
        <h2>${m.title}</h2>
        <p>${m.description}</p>
        <p>📚 ${m.chapters} bob &nbsp;|&nbsp; ⭐ ${m.rating}</p>
        <p>Janr: <strong>${m.genre}</strong></p>
        <span class="badge ${m.status === 'Davom etmoqda' ? 'badge-ongoing' : 'badge-done'}">
          ${m.status}
        </span>
        <br>
        <button class="read-btn">O'qishni boshlash →</button>
      </div>
    </div>
  `;
  document.getElementById('modal').classList.remove('hidden');
}

document.getElementById('close-modal').onclick = () =>
  document.getElementById('modal').classList.add('hidden');

document.getElementById('modal').onclick = (e) => {
  if (e.target === document.getElementById('modal'))
    document.getElementById('modal').classList.add('hidden');
};

document.getElementById('search').addEventListener('input', filter);
document.getElementById('genre-filter').addEventListener('change', filter);

function filter() {
  const q = document.getElementById('search').value.toLowerCase();
  const g = document.getElementById('genre-filter').value;
  render(allManga.filter(m =>
    m.title.toLowerCase().includes(q) &&
    (g === '' || m.genre === g)
  ));
}

loadManga();