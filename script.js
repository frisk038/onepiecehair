const IMAGES = [
  "asset/2B805CD6-32BC-468F-A695-6D4CAEC0DBC7.webp",
  "asset/3E96F7EA-4E86-4EF8-9A1C-4F64FB8A3EDD.webp",
  "asset/43824EAB-5665-4F5E-BCFF-5E5DD7707FE7.webp",
  "asset/6A111F99-3491-4562-A3E3-14E8AD7B9990.webp",
  "asset/7137D8BC-F0EF-4072-B657-AAF3A7E375E8.webp",
  "asset/849C65C5-3DB5-4D67-BB42-97F183D666D1.webp",
  "asset/BD613BB2-0958-41C6-8191-4EE0AC0FA024.webp",
  "asset/C964B3B1-B399-407D-8538-697BB79E7637.webp",
  "asset/F005512F-F91A-4112-BE72-6E877E8DD227.webp",
];

const img     = document.getElementById("hair-grid");
const loading = document.getElementById("loading");
const btn     = document.getElementById("refresh-btn");

let lastIndex = -1;

function pickRandom() {
  if (IMAGES.length === 1) return 0;
  let idx;
  do { idx = Math.floor(Math.random() * IMAGES.length); } while (idx === lastIndex);
  return idx;
}

function showImage(src) {
  // Reset state
  img.classList.remove("loaded");
  loading.classList.remove("hidden");

  img.onload = () => {
    loading.classList.add("hidden");
    img.classList.add("loaded");
  };

  img.onerror = () => {
    loading.innerHTML = "⚠️ Image introuvable";
  };

  img.src = src;
}

function loadNew() {
  lastIndex = pickRandom();
  showImage(IMAGES[lastIndex]);
}

btn.addEventListener("click", loadNew);

// Charge une image aléatoire au démarrage
loadNew();
