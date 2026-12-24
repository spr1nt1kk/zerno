// Показывает данные из data.js и собирает заказ для WhatsApp.
const $ = (id) => document.getElementById(id);
const money = (n) => `${n.toLocaleString("ru-RU")} ₸`;
const counts = new Map();

function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

const whatsapp = (text) => `https://wa.me/${CAFE.phone}?text=${encodeURIComponent(text)}`;

function updateOrder() {
  const chosen = MENU.flatMap((group) => group.items).filter((item) => counts.get(item) > 0);
  const total = chosen.reduce((sum, item) => sum + item.price * counts.get(item), 0);
  $("order").hidden = chosen.length === 0;
  $("total").textContent = money(total);
  const lines = chosen.map((item) => `${item.name} × ${counts.get(item)}: ${money(item.price * counts.get(item))}`);
  $("send").href = whatsapp(`Здравствуйте! Мой заказ:\n${lines.join("\n")}\nИтого: ${money(total)}\nЗаберу ${$("when").value}`);
}

function dish(item) {
  const row = make("li", "", item.soldOut ? "sold-out" : "");
  row.append(make("span", item.name, "name"), make("span", money(item.price), "price"));
  if (item.soldOut) {
    row.append(make("span", "закончилось", "badge"));
    return row;
  }
  const minus = make("button", "−");
  const amount = make("output", "0");
  const plus = make("button", "+");
  minus.type = plus.type = "button";
  minus.setAttribute("aria-label", `Убрать: ${item.name}`);
  plus.setAttribute("aria-label", `Добавить: ${item.name}`);
  const change = (step) => {
    const count = Math.max(0, (counts.get(item) ?? 0) + step);
    counts.set(item, count);
    amount.textContent = count;
    minus.hidden = amount.hidden = count === 0;
    updateOrder();
  };
  minus.hidden = amount.hidden = true;
  minus.onclick = () => {
    change(-1);
    if (minus.hidden) plus.focus();
  };
  plus.onclick = () => change(1);
  const counter = make("div", "", "counter");
  counter.append(minus, amount, plus);
  row.append(counter);
  return row;
}

if (typeof CAFE === "undefined") {
  // в data.js ошибка: показываем понятную надпись вместо пустоты
  $("menu").append(make("p", "Меню обновляется, загляните чуть позже"));
} else {
  for (const group of MENU) {
    const section = make("section");
    const list = make("ul");
    list.append(...group.items.map(dish));
    section.append(make("h2", group.title), list);
    $("menu").append(section);
  }

  for (const file of PHOTOS) {
    const image = new Image();
    image.src = file;
    image.alt = "";
    image.loading = "lazy";
    $("photos").append(image);
  }
  $("photos").hidden = PHOTOS.length === 0;

  const part = (options) => new Intl.DateTimeFormat("en-GB", { timeZone: CAFE.timezone, ...options }).format();
  const hour = Number(part({ hour: "2-digit", hourCycle: "h23" }));
  const opens = part({ weekday: "short" }) === "Sun" ? CAFE.opensSunday : CAFE.opens;
  $("status").textContent = hour >= opens && hour < CAFE.closes ? `Открыто до ${CAFE.closes}:00` : "Закрыто";
  $("hours").textContent = `${CAFE.opens}:00–${CAFE.closes}:00, в воскресенье с ${CAFE.opensSunday}:00`;
  $("address").textContent = CAFE.address;
  $("map").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CAFE.address)}`;
  $("write").href = whatsapp("Здравствуйте! У меня вопрос:");
  $("when").onchange = updateOrder;
  $("order").onsubmit = (event) => event.preventDefault();
}
