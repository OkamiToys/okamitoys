/*
  Здесь меняются товары и контакты. Остальные файлы трогать не нужно.

  Пустое поле "" на сайте не показывается, либо вместо него стоит «wkrótce».
  Чтобы добавить игрушку, скопируй блок { ... } внутри PRODUCTS и поменяй данные.
  Фото клади в папку img: большое name.webp и маленькое name-min.webp.
*/
const SHOP = {
  email: "",     // например: "sklep@..."
  phone: "",     // например: "+48 ..."
  allegro: "",   // ссылка на профиль продавца на Allegro
  company: "",   // название фирмы, адрес, NIP
};

const PRODUCTS = [
  {
    name: "Gniotek wazelinowy Papier Toaletowy",
    price: "",   // например: "00,00 zł"
    buyUrl: "",  // ссылка на объявление, где можно купить
    text: "Wygląda jak rolka papieru, a w środku jest miękkie wazelinowe wypełnienie. Można go ściskać, ugniatać i zgniatać w dłoni.",
    facts: [
      ["Rozmiar", "9 cm"],
      ["Wypełnienie", "wazelinowe"],
      ["Wiek", "3+"],
      ["Opakowanie", "pudełko z okienkiem"],
    ],
    photos: [
      ["gniotek-w-dloni", "Gniotek ściskany w dłoni"],
      ["gniotek-biurko", "Gniotek na biurku w pokoju dziecka"],
      ["gniotek-detal", "Zbliżenie na warstwy i wytłoczony wzór"],
      ["gniotek-pudelko", "Gniotek w pudełku z okienkiem"],
    ],
  },
];
