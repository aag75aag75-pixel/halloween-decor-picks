// ---------------------------------------------------------------------------
// PRODUCTS: edit this array to add/remove/update items.
// Replace "link" with your real Amazon affiliate URL once you have your
// Amazon Associates tracking ID, e.g.:
//   https://www.amazon.com/dp/B0XXXXXXX?tag=YOURTAG-20
// Replace "image" with a real product photo URL (or a hosted image path)
// once you pick the actual product from Amazon.
// ---------------------------------------------------------------------------
const PRODUCTS = [
  {
    id: "pumpkin-lights",
    title: "Светящиеся тыквы-фонари (набор 3 шт.)",
    description: "LED-тыквы для крыльца и двора, работают от батареек, таймер включения.",
    image: "https://placehold.co/400x300/f97316/ffffff?text=Pumpkin+Lights",
    link: "https://www.amazon.com/s?k=light+up+halloween+pumpkins&tag=YOURTAG-20"
  },
  {
    id: "garland",
    title: "Гирлянда с тыквами и черепами",
    description: "Декоративная гирлянда 3м для дома и вечеринки, тёплый свет.",
    image: "https://placehold.co/400x300/7c3aed/ffffff?text=Halloween+Garland",
    link: "https://www.amazon.com/s?k=halloween+string+lights&tag=YOURTAG-20"
  },
  {
    id: "spiderweb",
    title: "Паутина декоративная (набор)",
    description: "Растягивающаяся паутина для входа и двора, с паучками в комплекте.",
    image: "https://placehold.co/400x300/111827/ffffff?text=Spider+Web",
    link: "https://www.amazon.com/s?k=halloween+spider+web+decoration&tag=YOURTAG-20"
  },
  {
    id: "wreath",
    title: "Венок на дверь «Хэллоуин»",
    description: "Осенний венок с тыквами и листьями, готов к использованию сразу из коробки.",
    image: "https://placehold.co/400x300/ea580c/ffffff?text=Door+Wreath",
    link: "https://www.amazon.com/s?k=halloween+door+wreath&tag=YOURTAG-20"
  },
  {
    id: "inflatable-ghost",
    title: "Надувной декор «Привидение» для двора",
    description: "Большая надувная фигура с подсветкой, крепления в комплекте.",
    image: "https://placehold.co/400x300/6d28d9/ffffff?text=Inflatable+Ghost",
    link: "https://www.amazon.com/s?k=halloween+inflatable+yard+decoration&tag=YOURTAG-20"
  },
  {
    id: "flameless-candles",
    title: "Свечи-таймер с эффектом пламени",
    description: "Безопасные LED-свечи, автоматическое включение по таймеру каждый день.",
    image: "https://placehold.co/400x300/f59e0b/ffffff?text=Flameless+Candles",
    link: "https://www.amazon.com/s?k=halloween+flameless+candles&tag=YOURTAG-20"
  },
  {
    id: "table-set",
    title: "Скатерть и посуда «Хэллоуин» (набор)",
    description: "Тематическая сервировка стола для праздничного ужина или вечеринки.",
    image: "https://placehold.co/400x300/16a34a/ffffff?text=Table+Set",
    link: "https://www.amazon.com/s?k=halloween+tablecloth+set&tag=YOURTAG-20"
  },
  {
    id: "witch-decor",
    title: "Костюм-декор «Ведьма» для крыльца",
    description: "Фигура ведьмы в полный рост, ткань + каркас, легко устанавливается.",
    image: "https://placehold.co/400x300/1f2937/ffffff?text=Witch+Decor",
    link: "https://www.amazon.com/s?k=halloween+witch+porch+decoration&tag=YOURTAG-20"
  }
];

function renderProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = PRODUCTS.map((p) => `
    <div class="product-card" id="${p.id}">
      <img src="${p.image}" alt="${p.title}" loading="lazy">
      <div class="body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <a class="buy-button" href="${p.link}" target="_blank" rel="nofollow sponsored noopener">
          Смотреть на Amazon →
        </a>
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderProducts);
