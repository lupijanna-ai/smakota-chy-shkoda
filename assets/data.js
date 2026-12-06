// Довідник «Смакота чи шкода?».
// Перелік шкідливих продуктів узято з pawsoff.co.nz (Новозеландська ветеринарна асоціація)
// і звірено з Merck Veterinary Manual та ASPCA. Ключі джерел — у полі src.
//
// Як замінити емодзі на фото: покладіть файл у assets/img/<назва>.webp (прозорий фон)
// і допишіть продукту img: '<назва>'. Тоді фото з’явиться і в довіднику, і в грі.
window.SOURCES = {
  pawsoff: { label: 'NZVA / Paws Off: Stop! These ingredients are not nice for pets', url: 'https://pawsoff.co.nz/ingredients.htm' },
  merckChoc: { label: 'Merck Veterinary Manual: Chocolate toxicosis', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals' },
  merckXylitol: { label: 'Merck Veterinary Manual: Xylitol toxicosis in dogs', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs' },
  merckGrape: { label: 'Merck Veterinary Manual: Raisin and grape toxicosis', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/raisin-and-grape-toxicosis-in-dogs' },
  merckAllium: { label: 'Merck Veterinary Manual: Garlic and onion (Allium) toxicosis', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals' },
  merckDough: { label: 'Merck Veterinary Manual: Bread dough toxicosis', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/bread-dough-toxicosis-in-animals' },
  merckAlcohol: { label: 'Merck Veterinary Manual: Toxicoses from alcohols', url: 'https://www.merckvetmanual.com/toxicology/toxicoses-from-household-hazards/toxicoses-from-alcohols-in-animals' },
  merckMacadamia: { label: 'Merck Veterinary Manual: Macadamia nut toxicosis in dogs', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/macadamia-nut-toxicosis-in-dogs' },
  merckAvocado: { label: 'Merck Veterinary Manual: Avocado toxicosis', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/avocado-toxicosis-in-animals' },
  aspca: { label: 'ASPCA: People foods to avoid feeding your pets', url: 'https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets' },
  akc: { label: 'AKC: Fruits and vegetables dogs can and can’t eat', url: 'https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/' },
  catsMilk: { label: 'Cats Protection: Are cats lactose intolerant?', url: 'https://www.cats.org.uk/cats-blog/are-cats-lactose-intolerant' }
};

// Спільні описи шкідливих продуктів (однакові для котів і собак, якщо не вказано інакше).
const BAD = {
  chocolate: { name: 'Шоколад', emoji: '🍫', img: 'chocolate', src: ['pawsoff', 'merckChoc'],
    text: 'Містить теобромін і кофеїн. Тварини виводять їх дуже повільно: блювання, тремор, порушення серцевого ритму. Що темніший шоколад, то небезпечніший.' },
  xylitol: { name: 'Ксиліт', emoji: '🍬', img: 'xylitol', src: ['pawsoff', 'merckXylitol'],
    text: 'Цукрозамінник у жуйці, льодяниках і деяких арахісових пастах. У собак різко знижує цукор у крові й може зруйнувати печінку.' },
  onion: { name: 'Цибуля', emoji: '🧅', img: 'onion', src: ['pawsoff', 'merckAllium'],
    text: 'Руйнує еритроцити й може спричинити анемію. Небезпечні всі частини рослини, і сира, і смажена, і сушена цибуля.' },
  garlic: { name: 'Часник', emoji: '🧄', img: 'garlic', src: ['pawsoff', 'merckAllium'],
    text: 'Родич цибулі з тією ж дією на еритроцити. Часниковий порошок концентрованіший за свіжий часник.' },
  leek: { name: 'Цибуля-порей', emoji: '🥬', img: 'leek', src: ['pawsoff', 'merckAllium'],
    text: 'Теж із родини цибулевих: пошкоджує еритроцити. Найризикованіші сушений порей і порошок.' },
  grapes: { name: 'Виноград і родзинки', emoji: '🍇', img: 'grapes', src: ['pawsoff', 'merckGrape'],
    text: 'Можуть спричинити гостре ураження нирок. Безпечної кількості не встановлено, а родзинки й інші сушені ягоди ще концентрованіші.' },
  caffeine: { name: 'Кава й кофеїн', emoji: '☕', img: 'caffeine', src: ['pawsoff', 'merckChoc'],
    text: 'Кава, чай, енергетики й деякі ліки. Тварини значно чутливіші до кофеїну, ніж люди: неспокій, прискорене серцебиття, судоми.' },
  alcohol: { name: 'Алкоголь', emoji: '🍷', img: 'alcohol', gameImg: 'alcohol-game', src: ['pawsoff', 'merckAlcohol'],
    text: 'Навіть невелика кількість небезпечна: блювання, судоми, пригнічення дихання. Прихований алкоголь буває в десертах і соусах.' },
  dough: { name: 'Сире дріжджове тісто', emoji: '🍞', img: 'dough', src: ['pawsoff', 'merckDough'],
    text: 'Тісто підходить у теплому шлунку, розтягує його й утворює спирт. Можливі здуття й алкогольне отруєння.' },
  macadamia: { name: 'Горіхи макадамії', emoji: '🌰', img: 'macadamia', src: ['pawsoff', 'merckMacadamia'],
    text: 'У собак спричиняють слабкість задніх лап, тремор, блювання й жар. Мигдаль і фісташки ризиковані через закупорку кишківника.' },
  stone: { name: 'Кісточкові фрукти', emoji: '🍑', img: 'stone', src: ['pawsoff', 'aspca'],
    text: 'Персики, сливи, абрикоси. Кісточка може застрягнути в горлі чи кишківнику, а ще містить сполуки, з яких утворюється ціанід.' },
  avocado: { name: 'Авокадо', emoji: '🥑', img: 'avocado', src: ['pawsoff', 'merckAvocado'],
    text: 'Жирна м’якоть може спричинити блювання й діарею, а велика кісточка небезпечна закупоркою.' },
  chips: { name: 'Чіпси', emoji: '🥔', img: 'chips', src: ['aspca'],
    text: 'Дуже солоні й жирні. Сіль викликає спрагу, блювання й діарею, а у великій кількості — сольове отруєння. Жирна їжа може спровокувати панкреатит.' },
  milk: { name: 'Коров’яче молоко', emoji: '🥛', img: 'milk', gameImg: 'milk-game', src: ['catsMilk', 'aspca'],
    text: 'Багато дорослих котів погано перетравлюють лактозу. Молоко може спричинити діарею, здуття й біль у животі.' }
};
// Описи лише для екрана помилки в грі: кожен зрозумілий сам по собі і прямо каже, у чому шкода.
// До 4 рядків на телефоні. Довідник і далі показує поле text.
const GAME_TEXT = {
  chocolate: 'Теобромін і кофеїн у шоколаді отруйні для тварин: блювання, тремор, збої серцевого ритму. Найнебезпечніший — темний шоколад.',
  xylitol: 'Цукрозамінник у жуйці й цукерках. У собак різко знижує цукор у крові: слабкість, судоми, а ще може зруйнувати печінку.',
  onion: 'Руйнує червоні клітини крові й може спричинити анемію: слабкість і бліді ясна. Шкодить сира, смажена й сушена цибуля.',
  garlic: 'Руйнує червоні клітини крові й може спричинити анемію: слабкість і бліді ясна. Порошок ще небезпечніший за свіжий часник.',
  leek: 'Руйнує червоні клітини крові й може спричинити анемію: слабкість і бліді ясна. Сушений порей ще небезпечніший.',
  grapes: 'Можуть раптово уразити нирки, аж до ниркової недостатності. Безпечної кількості немає, родзинки ще небезпечніші.',
  caffeine: 'Кофеїн перезбуджує серце й нерви: неспокій, прискорене серцебиття, тремор, судоми. Тварини дуже чутливі до нього.',
  alcohol: 'Навіть ковток небезпечний: блювання, втрата координації, судоми, пригнічення дихання. Буває прихований у десертах і соусах.',
  dough: 'Сире тісто росте в теплому шлунку й роздуває його, а дріжджі виділяють спирт: здуття й отруєння алкоголем.',
  macadamia: 'Отруйні для собак: слабкість і тремтіння задніх лап, блювання, жар. Симптоми з’являються вже за кілька годин.',
  stone: 'Кісточка персика, сливи чи абрикоси може застрягти в горлі чи кишківнику, а ще в ній є речовини, що виділяють ціанід.',
  avocado: 'Жирна м’якоть спричиняє блювання й діарею, а велика кісточка може застрягти й закупорити кишківник.',
  chips: 'Багато солі й жиру: спрага, блювання, діарея, а то й сольове отруєння. Жирне може спричинити запалення підшлункової.',
  milk: 'Багато дорослих котів не перетравлюють лактозу. Від молока бувають діарея, здуття й біль у животі.'
};
for (const k in GAME_TEXT) BAD[k].gameText = GAME_TEXT[k];
const bad = (key, extra) => Object.assign({ id: key, bad: true }, BAD[key], extra);

window.GUIDE = {
  dogs: [
    bad('chocolate'), bad('xylitol'), bad('grapes'), bad('onion'), bad('garlic'), bad('leek'),
    bad('macadamia'), bad('caffeine'), bad('alcohol'), bad('dough'), bad('stone'), bad('avocado'), bad('chips'),
    { id: 'carrot', name: 'Морква', emoji: '🥕', img: 'carrot', bad: false, src: ['akc'],
      text: 'Сира або варена, невеликими шматочками без солі, олії й приправ.' },
    { id: 'cucumber', name: 'Огірок', emoji: '🥒', img: 'cucumber', bad: false, src: ['akc'],
      text: 'Свіжий, невеликими шматочками. Мариновані й солоні огірки не підходять.' },
    { id: 'apple', name: 'Яблуко', emoji: '🍎', img: 'apple', bad: false, src: ['akc'],
      text: 'Тонкі скибочки без серцевини й насіння.' },
    { id: 'chicken', name: 'Варена курка', emoji: '🍗', img: 'chicken', bad: false, src: ['aspca'],
      text: 'Невеликий шматочок без шкіри, кісток, солі та приправ.' }
  ],
  cats: [
    bad('chocolate'), bad('milk'), bad('grapes'), bad('onion'), bad('garlic'), bad('leek'),
    bad('caffeine'), bad('alcohol'), bad('dough'), bad('stone'), bad('avocado'), bad('chips'),
    { id: 'chicken', name: 'Варена курка чи індичка', emoji: '🍗', img: 'chicken', bad: false, src: ['aspca'],
      text: 'Невеликий шматочок вареного м’яса без шкіри, кісток, солі та приправ.' },
    { id: 'fish', name: 'Варена риба', emoji: '🐟', img: 'fish', bad: false, src: ['aspca'],
      text: 'Трохи звареної риби без кісток і приправ. Сира риба не підходить.' },
    { id: 'egg', name: 'Варене яйце', emoji: '🥚', img: 'egg', bad: false, src: ['aspca'],
      text: 'Тільки повністю зварене, без солі. Сирі яйця коту давати не варто.' },
    { id: 'carrot', name: 'Варена морква', emoji: '🥕', img: 'carrot', bad: false, src: ['aspca'],
      text: 'Кілька м’яких шматочків без солі й олії, як різноманітність, а не основна їжа.' }
  ]
};

// У грі падають усі продукти з довідника для обраної тварини.
// Щоб тимчасово прибрати продукт із гри, допишіть його id сюди, наприклад ['leek'].
window.GAME_SKIP = [];
