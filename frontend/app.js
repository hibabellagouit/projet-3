const CITIES = ["Paris", "Lyon", "Marseille"];
const cardsEl = document.getElementById("cards");
const errorEl = document.getElementById("error");

async function fetchCity(city) {
  const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data;
}

function renderCard(city, data) {
  return `
    <article class="card">
      <h2>${city}</h2>
      <p>Température : ${data.temperature}°C</p>
      <p>Humidité : ${data.humidity}%</p>
      <p>Condition : ${data.condition}</p>
    </article>`;
}

async function loadAll() {
  errorEl.classList.add("hidden");
  cardsEl.innerHTML = '<p>Chargement…</p>';
  try {
    const results = await Promise.all(CITIES.map(fetchCity));
    cardsEl.innerHTML = results.map((d, i) => renderCard(CITIES[i], d)).join("");
  } catch (e) {
    cardsEl.innerHTML = "";
    errorEl.textContent = e.message;
    errorEl.classList.remove("hidden");
  }
}

document.getElementById("refresh").addEventListener("click", loadAll);
loadAll();
