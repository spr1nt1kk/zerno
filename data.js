// ВСЁ, ЧТО МЕНЯЕТСЯ, НАХОДИТСЯ ЗДЕСЬ. Цены пишите слитно: 1900

const CAFE = {
  phone: "", // номер WhatsApp внутри кавычек, только цифры, начиная с 7
  address: "Садовая, 12",
  timezone: "Asia/Almaty",
  opens: 8,
  opensSunday: 9,
  closes: 21,
};

// Фото: загрузите файлы рядом с data.js и впишите имена, например ["zal.jpg", "syrniki.jpg"]
// Пока список пуст, на сайте просто нет блока с фото.
const PHOTOS = [];

// soldOut: true значит «закончилось»
const MENU = [
  {
    title: "Завтраки и еда",
    items: [
      { name: "Сырники со сметаной", price: 1900, soldOut: false },
      { name: "Омлет с сыром и зеленью", price: 1800, soldOut: false },
      { name: "Каша овсяная с ягодами", price: 1500, soldOut: false },
      { name: "Тост с авокадо и яйцом", price: 2400, soldOut: false },
      { name: "Суп дня", price: 1700, soldOut: false },
    ],
  },
  {
    title: "Кофе и чай",
    items: [
      { name: "Эспрессо", price: 700, soldOut: false },
      { name: "Американо", price: 900, soldOut: false },
      { name: "Капучино", price: 1200, soldOut: false },
      { name: "Латте", price: 1300, soldOut: false },
      { name: "Чай", price: 600, soldOut: false },
    ],
  },
];
