// Facts for the homepage — only from veon/client.json, ux/demo-home.md and design/concept.md.
// Nothing here is invented: no ratings, reviews, counters or prices beyond the 27.11.2026 snapshot.

export const brand = {
  name: "Запчасти ЗАЗ",
  tagline: "інтернет-магазин запчастин",
};

export const note = {
  future: "Розділ у розробці",
};

export interface Phone { href: string; display: string; operator: string; extra?: string; }

export const phones: Phone[] = [
  { href: "tel:+380503616003", display: "(050) 361-60-03", operator: "Vodafone, багатоканальний" },
  { href: "tel:+380677995025", display: "(067) 799-50-25", operator: "Київстар, багатоканальний", extra: "також Viber — лише повідомлення" },
  { href: "tel:+380930319061", display: "(093) 031-90-61", operator: "lifecell" },
];

export const mainPhone = phones[0];

export const channels = {
  viber: "viber://chat?number=%2B380677995025",
  viberNumber: "(067) 799-50-25",
  telegram: "https://t.me/zapchastizaz",
  email: "info@zapchastizaz.com.ua",
};

export const hours = {
  short: "Пн–Пт 9:00–17:00",
  weekend: "Сб–Нд вихідний",
};

export const address = {
  street: "вул. Космічна, 119",
  city: "Запоріжжя, 69050",
  landmarks: "Зупинки «Автоколона» / к/т «Космос», праворуч від автосалону Winner Ford, вхід з торця будівлі.",
  pickup: "Самовивіз — після погодження з менеджером.",
  map: "https://www.google.com/maps/search/?api=1&query=47.788879%2C35.218430",
};

export const nav = [
  { href: "#models", label: "Моделі" },
  { href: "#pidbir", label: "Підбір" },
  { href: "#delivery", label: "Доставка й оплата" },
  { href: "#about", label: "Про магазин" },
  { href: "#contacts", label: "Контакти" },
];

/** Models shown on the hero board (all of them are in the catalogue). */
export const boardModels = ["Ланос Сенс", "Таврія Славута", "Авео", "Лачетті", "Нексія", "Матіз"];

export interface Group { brand: string; models: string[]; }

export const groups: Group[] = [
  {
    brand: "ЗАЗ, Daewoo, Chevrolet",
    models: ["Таврія Славута", "Ланос Сенс", "Авео", "Авео T-300", "Лачетті", "Нексія", "Матіз", "Нубіра", "Леганза", "Епіка", "Такума", "Круз", "Каптива", "Еванда", "Форза"],
  },
  { brand: "Kia", models: ["Ceed", "Cerato K3", "Optima Magentis", "Rio", "Soul", "Carens", "Sportage", "Sorento"] },
  { brand: "Hyundai", models: ["Accent", "Elantra", "Getz", "i30", "Sonata", "Santa FE", "Tucson"] },
];

export const totalModels = groups.reduce((n, g) => n + g.models.length, 0);

export const categories = ["Оливи й автохімія", "Акумулятори", "Аксесуари", "Інструменти", "Уцінка"];

export interface Product { img: string; number: string; name: string; price: string; tag: string; }

export const products: Product[] = [
  { img: "kyb-665036", number: "665036", name: "Амортизатор KYB Premium передній, масло (к-т, 2 шт)", price: "3 630 грн", tag: "Ланос Сенс" },
  { img: "hepu-p999-g12", number: "P999-G12", name: "Антифриз HEPU G12 червоний (концентрат) 1,5 л", price: "402 грн", tag: "Оливи й автохімія" },
  { img: "gm-96110493", number: "96110493", name: "Свічки запалювання GM Ланос, Авео 1.5 (1 шт)", price: "231 грн", tag: "Ланос Сенс" },
  { img: "reinz-70-31414-10", number: "70-31414-10", name: "Герметик-прокладка VICTOR REINZ, 70 г", price: "149 грн", tag: "Оливи й автохімія" },
  { img: "kcf-7103", number: "KCF-7103", name: "Фільтр салону Кьоннер стандарт", price: "111 грн", tag: "Ланос Сенс" },
];

export const pricesDate = "27.11.2026";

export const footerLinks = ["Статті", "Новини", "Гарантії", "Угода користувача", "Політика конфіденційності", "Версія RU"];
