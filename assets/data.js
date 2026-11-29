// Довідник «Смакота чи шкода?»: короткі факти з ветеринарних джерел.
// Посилання на джерела в масиві SOURCES, у картках — їхні ключі.
window.SOURCES = {
  merckChoc: { label: 'Merck Veterinary Manual: Chocolate toxicosis', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals' },
  merckGrape: { label: 'Merck Veterinary Manual: Raisin and grape toxicosis in dogs', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/raisin-and-grape-toxicosis-in-dogs' },
  merckAllium: { label: 'Merck Veterinary Manual: Garlic and onion (Allium) toxicosis', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals' },
  aspca: { label: 'ASPCA: People foods to avoid feeding your pets', url: 'https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets' },
  akc: { label: 'AKC: Fruits and vegetables dogs can and can’t eat', url: 'https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/' },
  catsMilk: { label: 'Cats Protection: Are cats lactose intolerant?', url: 'https://www.cats.org.uk/cats-blog/are-cats-lactose-intolerant' },
  hillsMilk: { label: 'Hill’s Pet: Can cats drink milk?', url: 'https://www.hillspet.com/cat-care/nutrition-feeding/can-cats-drink-milk' }
};

window.GUIDE = {
  dogs: [
    { id: 'chocolate', name: 'Шоколад', emoji: '🍫', img: 'chocolate', bad: true, hidden: 'теобромін',
      text: 'Містить теобромін і кофеїн. Собаки виводять їх дуже повільно, тож можливі блювання, тремор, прискорене серцебиття й порушення серцевого ритму. Що темніший шоколад, то він небезпечніший.',
      src: ['merckChoc', 'aspca'] },
    { id: 'grapes', name: 'Виноград і родзинки', emoji: '🍇', img: 'grapes', bad: true, hidden: 'нирки',
      text: 'Можуть спричинити гостре ураження нирок. Чутливість у собак різна, і безпечної кількості не встановлено, тому навіть кілька ягід — ризик.',
      src: ['merckGrape', 'aspca'] },
    { id: 'onion', name: 'Цибуля й часник', emoji: '🧅', img: 'onion', bad: true, hidden: 'еритроцити',
      text: 'Сполуки сірки руйнують еритроцити й можуть спричинити анемію. Небезпечні і сира, і смажена, і сушена цибуля, а ознаки часто з’являються лише через кілька днів.',
      src: ['merckAllium', 'aspca'] },
    { id: 'chips', name: 'Чипси', emoji: '🥔', img: 'chips', bad: true, hidden: 'сіль і жир',
      text: 'Через високий вміст солі та жиру можуть спричинити розлад травлення, сильну спрагу, а жирна їжа підвищує ризик запалення підшлункової залози.',
      src: ['aspca'] },
    { id: 'carrot', name: 'Морква', emoji: '🥕', bad: false,
      text: 'Сира або варена, невеликими шматочками без солі, олії й приправ. Хрумке низькокалорійне ласощі.',
      src: ['akc'] },
    { id: 'cucumber', name: 'Огірок', emoji: '🥒', bad: false,
      text: 'Свіжий, невеликими шматочками. Мариновані й солоні огірки не підходять.',
      src: ['akc'] },
    { id: 'apple', name: 'Яблуко', emoji: '🍎', bad: false,
      text: 'Тонкі скибочки без серцевини й насіння. Насіння містить сполуки, з яких утворюється ціанід, а серцевиною можна вдавитися.',
      src: ['akc'] }
  ],
  cats: [
    { id: 'milk', name: 'Коров’яче молоко', emoji: '🥛', img: 'milk', bad: true, hidden: 'лактоза',
      text: 'Багато дорослих котів погано перетравлюють лактозу. Молоко може спричинити розлад травлення: діарею, здуття, біль у животі. Це не отруєння, а саме проблема з травленням.',
      src: ['catsMilk', 'hillsMilk'] },
    { id: 'onion', name: 'Цибуля й часник', emoji: '🧅', img: 'onion', bad: true, hidden: 'еритроцити',
      text: 'Коти особливо чутливі: сполуки сірки пошкоджують еритроцити й можуть спричинити анемію. Небезпечні також цибулевий порошок і соуси з ним.',
      src: ['merckAllium', 'aspca'] },
    { id: 'chocolate', name: 'Шоколад', emoji: '🍫', img: 'chocolate', bad: true, hidden: 'теобромін',
      text: 'Теобромін і кофеїн токсичні й для котів: блювання, неспокій, порушення серцевого ритму. Коти рідко його їдять, але краще тримати шоколад подалі.',
      src: ['merckChoc', 'aspca'] },
    { id: 'chips', name: 'Чипси', emoji: '🥔', img: 'chips', bad: true, hidden: 'сіль і жир',
      text: 'Сіль, жир і приправи (часто з цибулею чи часником) можуть спричинити розлад травлення у котів так само, як і в собак.',
      src: ['aspca'] },
    { id: 'chicken', name: 'Варена курка чи індичка', emoji: '🍗', bad: false,
      text: 'Невеликий шматочок вареного м’яса без шкіри, кісток, солі та приправ.',
      src: ['aspca'] },
    { id: 'egg', name: 'Варене яйце', emoji: '🥚', bad: false,
      text: 'Тільки повністю зварене, без солі. Сирі яйця коту давати не варто.',
      src: ['aspca'] },
    { id: 'treat', name: 'Ласощі для котів', emoji: '🐾', bad: false,
      text: 'Готові ласощі, зроблені саме для котів, найпростіше дозувати. Дотримуйтеся норми з упаковки.',
      src: [] }
  ]
};

// Для гри: що ловити й що оминати.
window.GAME_ITEMS = [
  { e: '🥕', good: true, name: 'Морква', tip: 'Ловимо! Невеликі шматочки без приправ.' },
  { e: '🥒', good: true, name: 'Огірок', tip: 'Ловимо! Свіжий, не маринований.' },
  { e: '🍎', good: true, name: 'Яблуко', tip: 'Ловимо! Без серцевини й насіння.' },
  { e: '🍫', good: false, name: 'Шоколад', tip: 'У шоколаді є теобромін. Собаки виводять його дуже повільно, тому можливі блювання, тремор і порушення серцевого ритму.' },
  { e: '🍇', good: false, name: 'Виноград', tip: 'Виноград і родзинки можуть спричинити гостре ураження нирок у собак. Безпечної кількості не встановлено.' },
  { e: '🧅', good: false, name: 'Цибуля', tip: 'Цибуля пошкоджує еритроцити й може спричинити анемію, навіть якщо вона смажена чи сушена.' }
];
