/* Реєстр категорій. Нова категорія = новий файл у content/ + рядок у index.html + запис тут у SOON, якщо ще не готова. */
window.JB = window.JB || { categories: [] };
JB.register = function (cat) { JB.categories.push(cat); };
JB.SOON = [
  { id: "photo", title: "Фото та відео", icon: "📷" },
  { id: "action", title: "Екшн-камери", icon: "🎥" },
  { id: "drones", title: "Дрони", icon: "🚁" },
  { id: "phones", title: "Смартфони", icon: "📱" },
  { id: "audio", title: "Навушники та аудіо", icon: "🎧" },
  { id: "wifi", title: "Wi-Fi та мережі", icon: "📶" },
  { id: "gadgets", title: "Гаджети", icon: "⌚" },
  { id: "basics", title: "Стандарти продажу JustBuy", icon: "🤝" }
];
