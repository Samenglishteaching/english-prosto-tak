// Сказка к теме 1 рабочей тетради, 3 класс. Слои: [глубина 1–4, рисунок 1000×700]. Фоны и герои: Blender, см. studio/story.py
const STORY = [
{ time: 'now', fly: '44% 67%', next: 'Войти в дом',
  layers: [
    [2, `${back(1, 2, `${O('moon', 'the moon', 'There is a moon in the sky.', 'луна', 'На небе луна.', [560, 40, 100, 100])}${O('tree', 'a tree', 'There is a tree near the house.', 'дерево', 'Рядом с домом дерево.', [585, 110, 265, 420])}${O('house', 'a house', 'There is a house in the forest.', 'дом', 'В лесу стоит дом.', [195, 135, 390, 400])}${O('door', 'a door', 'There is a blue door.', 'дверь', 'Вот синяя дверь.', [400, 400, 82, 142])}${O('flower', 'a flower', 'There is a flower near the house.', 'цветок', 'Около дома цветок.', [625, 465, 115, 190])}`)}`],
    [3, `${BEAR(318, 688)}<g class="key">${glow(690, 560, 60)}<image href="${pic('key')}" x="645" y="537" width="96" height="48"/></g>`],
    [4, `${glow(300, 420, 22, 'fly1')}${glow(620, 360, 18, 'fly2')}${glow(560, 600, 20, 'fly1')}${glow(470, 300, 16, 'fly2')}${glow(730, 480, 18, 'fly1')}`]],
  steps: [
    { say: [['Hello! I am Bear.', 'Привет! Я медведь.'], ['My cat is not here.', 'Моей кошки здесь нет.']] },
    { say: [['Look! There is a house.', 'Смотри! Там дом.'], ['Let’s find the cat!', 'Давай найдём кошку!']], tip: 'Нажимай на предметы в картинке и слушай слова.' },
    { task: 'There ___ a key under the flower.', ru: 'Под цветком лежит ключ.', ask: 'Открой дверь: выбери слово.', o: ['is', 'are'], a: 'is', hint: 'Почти! Ключ один. Когда предмет один, говорим is.', yes: 'Дверь открыта!' }] },
{ time: 'now', fly: '51% 34%', next: 'Идти дальше',
  layers: [
    [2, `${back(2, 4, `${O('window', 'a window', 'There is a window in the room.', 'окно', 'В комнате есть окно.', [415, 150, 192, 192])}${O('books', 'books', 'There are many books here.', 'книги', 'Здесь много книг.', [200, 186, 198, 360])}${O('desk', 'a desk', 'There is a desk near the window.', 'письменный стол', 'Около окна письменный стол.', [602, 415, 222, 146])}${O('lamp', 'a lamp', 'There is a lamp on the desk.', 'лампа', 'На столе лампа.', [630, 310, 100, 112])}${O('chairs', 'chairs', 'There are three chairs in the room.', 'стулья', 'В комнате три стула.', [396, 422, 318, 190])}`)}`],
    [3, `${BEAR(330, 692)}`]],
  steps: [
    { say: [['It is dark here.', 'Здесь темно.'], ['Let’s light the lamps!', 'Давай зажжём лампы!']] },
    { task: 'There ___ a lamp on the desk.', ru: 'На столе лампа.', ask: 'Зажги первую лампу.', o: ['is', 'are'], a: 'is', hint: 'Посмотри на стол: лампа одна. Один предмет: is.', yes: 'Первая лампа горит!' },
    { task: 'There ___ three chairs in the room.', ru: 'В комнате три стула.', ask: 'Зажги вторую лампу.', o: ['is', 'are'], a: 'are', hint: 'Посчитай стулья: их три. Когда предметов много, говорим are.', yes: 'Стало ещё светлее!' },
    { task: 'There ___ many books here.', ru: 'Здесь много книг.', ask: 'Зажги третью лампу.', o: ['is', 'are'], a: 'are', hint: 'Many значит «много». Попробуй слово для многих предметов.', yes: 'Все лампы горят!' },
    { say: [['Now it is light.', 'Теперь светло.'], ['But the cat is not here.', 'Но кошки здесь нет.']] }] },
{ time: 'now', fly: '50% 26%', next: 'Войти в картину',
  layers: [
    [2, `${back(3, 3, `${O('picture', 'a picture', 'There is a picture on the wall.', 'картина', 'На стене картина.', [408, 105, 196, 146])}${O('bed', 'a bed', 'There is a bed in the room.', 'кровать', 'В комнате кровать.', [322, 312, 433, 190])}${O('ball', 'a ball', 'There is a ball under the bed.', 'мяч', 'Под кроватью мяч.', [414, 494, 92, 106], 'r1')}${O('basket', 'a basket', 'There are three apples in the basket.', 'корзина', 'В корзине три яблока.', [501, 465, 154, 182])}${O('cat', 'a box', 'There is a cat in the box.', 'коробка', 'В коробке кошка.', [190, 440, 226, 204])}`)}`],
    [3, `${BEAR(708, 692)}`]],
  steps: [
    { say: [['This is my bedroom.', 'Это моя спальня.'], ['Where is the cat?', 'Где кошка?']] },
    { task: 'There ___ a ball under the bed.', ru: 'Под кроватью мяч.', ask: 'Загляни под кровать.', o: ['is', 'are'], a: 'is', hint: 'Мяч только один. Какое слово подходит для одного предмета?', yes: 'Вот он, мяч!' },
    { find: 'cat', task: 'Find the cat!', ru: 'Найди кошку!', ask: 'Нажми туда, где прячется кошка.', done: 'There is a cat in the box!', dru: 'Кошка в коробке!', hint: 'Здесь кошки нет. Смотри, где видны ушки!', yes: 'Кошка нашлась!' },
    { say: [['Hello, Cat!', 'Привет, кошка!'], ['Look! There is a magic picture.', 'Смотри! Там волшебная картина.']] }] },
{ time: 'was', fly: '43% 66%', pan: 115, next: 'Войти в дом',
  layers: [
    [2, `${back(4, 3, `${O('sun', 'the sun', 'There was a big sun in the sky.', 'солнце', 'На небе было большое солнце.', [362, 34, 100, 104])}${O('river', 'a river', 'There was a river near the house.', 'река', 'Около дома была река.', [230, 580, 540, 90])}${O('tree', 'a tree', 'There was a tall tree.', 'дерево', 'Там было высокое дерево.', [585, 110, 265, 420])}${O('house', 'a house', 'There was an old house near the river.', 'дом', 'Около реки был старый дом.', [195, 135, 390, 400], 'r1')}${O('birds', 'birds', 'There were five birds in the tree.', 'птицы', 'На дереве было пять птиц.', [600, 80, 270, 240], 'r2')}`)}`],
    [3, `${BEAR(440, 690)}${CAT(585, 692)}`]],
  steps: [
    { say: [['We are in the picture!', 'Мы внутри картины!'], ['This was yesterday.', 'Это было вчера.']], tip: 'Рассказываем о том, что было: was об одном предмете, were о многих.' },
    { task: 'There ___ an old house near the river.', ru: 'Около реки был старый дом.', ask: 'Верни дом в картину.', o: ['was', 'were'], a: 'was', hint: 'Дом один, и это было вчера. Один предмет: was.', yes: 'Дом вернулся!' },
    { task: 'There ___ five birds in the tree.', ru: 'На дереве было пять птиц.', ask: 'Позови птиц.', o: ['was', 'were'], a: 'were', hint: 'Птиц пять, это много. Для многих вчера говорим were.', yes: 'Птицы прилетели!' }] },
{ time: 'was', fly: '50% 45%', pan: 25, next: 'Вернуться домой',
  layers: [
    [2, `${back(5, 3, `${O('children', 'the zoo', 'There were many children in the zoo.', 'зоопарк', 'В зоопарке было много детей.', [238, 126, 292, 215])}${O('balloons', 'balloons', 'There were three balloons.', 'воздушные шары', 'Там было три воздушных шара.', [606, 48, 204, 250])}${O('table', 'a table', 'There was a table at the party.', 'стол', 'На празднике был стол.', [413, 436, 417, 178])}${O('cake', 'a cake', 'There was a big cake at the party.', 'торт', 'На празднике был большой торт.', [495, 250, 234, 226], 'r1')}`)}`],
    [3, `${BEAR(330, 692)}${CAT(708, 694)}`]],
  steps: [
    { say: [['There was a party in the house.', 'В доме был праздник.'], ['Let’s look!', 'Давай посмотрим!']] },
    { task: 'There ___ a big cake at the party.', ru: 'На празднике был большой торт.', ask: 'Поставь торт на стол.', o: ['was', 'were'], a: 'was', hint: 'Торт большой, но один. Один предмет вчера: was.', yes: 'Какой большой торт!' },
    { task: 'There ___ many children in the zoo.', ru: 'В зоопарке было много детей.', ask: 'Помоги детям попасть на картину.', o: ['was', 'were'], a: 'were', hint: 'Many children значит «много детей». Много вчера: were.', yes: 'Дети в зоопарке!' }] },
{ time: 'now', end: true,
  layers: [
    [2, `${back(6, 1, `${O('sun', 'the sun', 'There is a sun in the sky.', 'солнце', 'На небе солнце.', [362, 34, 100, 104])}${O('tree', 'a tree', 'There are apples in the tree.', 'дерево', 'На дереве яблоки.', [585, 110, 265, 260])}${O('house', 'a house', 'There is a house near the tree.', 'дом', 'Около дерева дом.', [195, 135, 390, 400])}${O('cake', 'a cake', 'There is a new cake for you.', 'торт', 'Для тебя новый торт.', [548, 366, 270, 330])}`)}`],
    [3, `${BEAR(320, 690)}${CAT(478, 694)}`],
    [4, `${[1, 2, 3].map(n => `<g class="conf c${n}">${many(11, i => `<path transform="translate(${(i * 91 + n * 37) % 1000} ${(i * 211 + n * 90) % 700}) rotate(${i * 47})" d="M-7-5H7V5H-7Z" fill="${['#e8382b', '#ffd23f', '#2f63c9', '#3fa34d', '#8468c4'][(i + n) % 5]}"/>`)}</g>`).join('')}`]],
  steps: [
    { say: [['Yesterday there was a party.', 'Вчера был праздник.'], ['Today there is a new party for you!', 'Сегодня новый праздник, для тебя!']], end: true }] }
];
