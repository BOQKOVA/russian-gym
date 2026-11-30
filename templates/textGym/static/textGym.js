
/* ============ DATA ============
 Eleven short A1 texts, one for each Noun Gym topic.
 In a text, {form|noun} marks a noun from Noun Gym. Write just {form} when the form is the dictionary form.
 An apostrophe ' after a vowel = stress mark. */
const S=s=>s.replace(/([аеиоуыэюяё])'/gi,'$1́');
const TOPICS = {
  family:   {ru:"семья'",            en:'Family',          e:'👪', c:'var(--pink)'},
  food:     {ru:"еда'",              en:'Food & drink',    e:'🍎', c:'var(--green)'},
  home:     {ru:"дом",               en:'Home',            e:'🏠', c:'var(--yellow)'},
  city:     {ru:"го'род",            en:'City',            e:'🏙️', c:'var(--blue)'},
  transport:{ru:"тра'нспорт",        en:'Transport',       e:'🚌', c:'var(--lilac)'},
  clothes:  {ru:"оде'жда",           en:'Clothes',         e:'👗', c:'var(--pink)'},
  body:     {ru:"те'ло",             en:'Body',            e:'✋', c:'var(--red)'},
  nature:   {ru:"приро'да",          en:'Nature & weather',e:'🌳', c:'var(--green)'},
  animals:  {ru:"живо'тные",         en:'Animals',         e:'🐶', c:'var(--yellow)'},
  time:     {ru:"вре'мя",            en:'Time',            e:'⏰', c:'var(--blue)'},
  study:    {ru:"учёба и рабо'та",   en:'Study & work',    e:'📚', c:'var(--lilac)'}
};
Object.values(TOPICS).forEach(t=>t.ru=S(t.ru));

/* The Noun Gym nouns (copied from templates/nounGym): word | english | topic | level | emoji */
const NOUN_RAW=`
ма'ма|mum|family|A1|👩
па'па|dad|family|A1|👨
брат|brother|family|A1|👦
сестра'|sister|family|A1|👧
сын|son|family|A2|👶
дочь|daughter|family|A2|👩‍🦰
ба'бушка|grandmother|family|A1|👵
де'душка|grandfather|family|A1|👴
семья'|family|family|A1|👪
ребёнок|child|family|A1|🧒
муж|husband|family|A2|🤵
жена'|wife|family|A2|👰
друг|friend|family|A1|🤝
подру'га|friend (female)|family|A1|👯
хлеб|bread|food|A1|🍞
молоко'|milk|food|A1|🥛
вода'|water|food|A1|💧
сыр|cheese|food|A1|🧀
я'блоко|apple|food|A1|🍎
бана'н|banana|food|A1|🍌
яйцо'|egg|food|A1|🥚
ры'ба|fish|food|A1|🐟
мя'со|meat|food|A1|🥩
суп|soup|food|A1|🍲
чай|tea|food|A1|🍵
ко'фе|coffee|food|A1|☕
сала'т|salad|food|A2|🥗
карто'шка|potatoes|food|A2|🥔
пиро'г|pie|food|A2|🥧
сок|juice|food|A1|🧃
дом|house|home|A1|🏠
кварти'ра|flat, apartment|home|A1|🏢
ко'мната|room|home|A1|🛋️
ку'хня|kitchen|home|A1|🍳
окно'|window|home|A1|🪟
дверь|door|home|A1|🚪
стол|table|home|A1|
стул|chair|home|A1|🪑
крова'ть|bed|home|A1|🛏️
дива'н|sofa|home|A2|
ла'мпа|lamp|home|A2|💡
холоди'льник|fridge|home|A2|🧊
зе'ркало|mirror|home|A2|🪞
ключ|key|home|A2|🔑
го'род|city, town|city|A1|🏙️
у'лица|street|city|A1|🛣️
магази'н|shop|city|A1|🛒
парк|park|city|A1|🎠
музе'й|museum|city|A1|🏛️
кафе'|café|city|A1|
рестора'н|restaurant|city|A1|🍽️
апте'ка|pharmacy|city|A2|💊
больни'ца|hospital|city|A2|🏥
банк|bank|city|A2|🏦
по'чта|post office|city|A2|📮
пло'щадь|square|city|A2|⛲
мост|bridge|city|A2|🌉
вокза'л|train station|city|A2|🚉
гости'ница|hotel|city|A2|🏨
маши'на|car|transport|A1|🚗
авто'бус|bus|transport|A1|🚌
по'езд|train|transport|A1|🚆
метро'|metro|transport|A1|🚇
такси'|taxi|transport|A1|🚕
самолёт|plane|transport|A1|✈️
велосипе'д|bicycle|transport|A2|🚲
трамва'й|tram|transport|A2|🚋
биле'т|ticket|transport|A2|🎫
пла'тье|dress|clothes|A1|👗
руба'шка|shirt|clothes|A1|👔
ю'бка|skirt|clothes|A1|
су'мка|bag|clothes|A1|👜
часы'|watch, clock|clothes|A1|⌚
ку'ртка|jacket|clothes|A2|🧥
пальто'|coat|clothes|A2|
ша'пка|hat|clothes|A2|🧢
брю'ки|trousers|clothes|A2|👖
очки'|glasses|clothes|A2|👓
рука'|hand, arm|body|A1|✋
нога'|leg, foot|body|A1|🦵
глаз|eye|body|A1|👁️
нос|nose|body|A1|👃
голова'|head|body|A2|🙂
у'хо|ear|body|A2|👂
рот|mouth|body|A2|👄
зуб|tooth|body|A2|🦷
се'рдце|heart|body|A2|❤️
во'лосы|hair|body|A2|💇
со'лнце|sun|nature|A1|☀️
дождь|rain|nature|A1|🌧️
снег|snow|nature|A1|❄️
мо'ре|sea|nature|A1|🌊
река'|river|nature|A1|🏞️
де'рево|tree|nature|A1|🌳
цвето'к|flower|nature|A1|🌸
лес|forest|nature|A2|🌲
гора'|mountain|nature|A2|⛰️
ве'тер|wind|nature|A2|💨
звезда'|star|nature|A2|⭐
луна'|moon|nature|A2|🌙
соба'ка|dog|animals|A1|🐶
ко'шка|cat|animals|A1|🐱
кот|cat (male)|animals|A1|🐈
пти'ца|bird|animals|A1|🐦
ло'шадь|horse|animals|A2|🐴
коро'ва|cow|animals|A2|🐮
медве'дь|bear|animals|A2|🐻
мышь|mouse|animals|A2|🐭
волк|wolf|animals|A2|🐺
лиса'|fox|animals|A2|🦊
день|day|time|A1|🌞
ночь|night|time|A1|🌃
у'тро|morning|time|A1|🌅
ве'чер|evening|time|A1|🌆
неде'ля|week|time|A1|📅
ме'сяц|month|time|A1|🗓️
год|year|time|A1|🎆
час|hour|time|A1|🕐
мину'та|minute|time|A2|⏱️
пра'здник|holiday|time|A2|🎉
вре'мя|time|time|A2|⏳
кни'га|book|study|A1|📕
ру'чка|pen|study|A1|🖊️
каранда'ш|pencil|study|A1|✏️
тетра'дь|notebook|study|A1|📓
слова'рь|dictionary|study|A2|📖
учи'тель|teacher|study|A1|🧑‍🏫
студе'нт|student|study|A1|🧑‍🎓
врач|doctor|study|A1|🩺
шко'ла|school|study|A1|🏫
университе'т|university|study|A1|🎓
компью'тер|computer|study|A1|💻
телефо'н|phone|study|A1|📱
уро'к|lesson|study|A1|📝
вопро'с|question|study|A2|❓
и'мя|name|study|A1|🏷️

`;
const NOUNS=NOUN_RAW.trim().split('\n').map(l=>{const [w,en,topic,lvl,e]=l.trim().split('|');return {w:S(w),en,topic,lvl,e};});
const NOUN=Object.fromEntries(NOUNS.map(n=>[n.w,n]));

/* sents: [Russian, English]. tf: [statement, English, true/false, what the text really says (for false ones)] */
const TEXTS=[
 {id:'family',topic:'family',title:"Моя' семья'",en:'My family',
  sents:[["Меня' зову'т А'нна.","My name is Anna."],["Э'то моя' {семья'}.","This is my family."],["Мой {па'па} — {учи'тель}, а моя' {ма'ма} — {врач}.","My dad is a teacher, and my mum is a doctor."],["У меня' есть {брат} и {сестра'}.","I have a brother and a sister."],["Мой брат — {студе'нт}, а сестра' ещё хо'дит в {шко'лу|шко'ла}.","My brother is a student, and my sister still goes to school."],["{Ба'бушка} и {де'душка} живу'т ря'дом.","Grandma and grandpa live nearby."],["Ве'чером мы все вме'сте пьём {чай}.","In the evening we all drink tea together."],["Я о'чень люблю' мою' {семью'|семья'}!","I love my family very much!"]],
  tf:[["Па'па — учи'тель.","Dad is a teacher.",true],["У А'нны есть брат.","Anna has a brother.",true],["Ма'ма — студе'нт.","Mum is a student.",false,"Ма'ма — врач."],["Ве'чером они' пьют ко'фе.","In the evening they drink coffee.",false,"Ве'чером они' пьют чай."]]},
 {id:'food',topic:'food',title:"За'втрак и обе'д",en:'Breakfast and lunch',
  sents:[["{У'тро}. Я на {ку'хне|ку'хня}.","It’s morning. I’m in the kitchen."],["На {столе'|стол} {хлеб}, {сыр} и {я'йца|яйцо'}.","On the table there’s bread, cheese and eggs."],["Я пью {ко'фе} с {молоко'м|молоко'}.","I drink coffee with milk."],["Брат не пьёт ко'фе. Он пьёт {сок}.","My brother doesn’t drink coffee. He drinks juice."],["Ма'ма ест {я'блоко} и {бана'н}.","Mum eats an apple and a banana."],["На обе'д у нас {суп} и {ры'ба}.","For lunch we have soup and fish."],["Па'па лю'бит {мя'со}, а я люблю' {сала'т}.","Dad loves meat, and I love salad."]],
  tf:[["Я пью ко'фе с молоко'м.","I drink coffee with milk.",true],["Брат пьёт чай.","My brother drinks tea.",false,"Брат пьёт сок."],["Ма'ма ест я'блоко.","Mum eats an apple.",true],["На обе'д у нас пиро'г.","For lunch we have pie.",false,"На обе'д у нас суп и ры'ба."]]},
 {id:'flat',topic:'home',title:"Моя' кварти'ра",en:'My flat',
  sents:[["Я живу' в {кварти'ре|кварти'ра}.","I live in a flat."],["Здесь две {ко'мнаты|ко'мната} и {ку'хня}.","There are two rooms and a kitchen."],["В мое'й {ко'мнате|ко'мната} есть {крова'ть}, {стол} и {стул}.","In my room there’s a bed, a table and a chair."],["{Окно'} большо'е, поэ'тому в ко'мнате всегда' светло'.","The window is big, so the room is always bright."],["{Дверь} на ку'хню всегда' откры'та.","The door to the kitchen is always open."],["Ве'чером я чита'ю {кни'гу|кни'га} на крова'ти.","In the evening I read a book in bed."],["Э'то ма'ленький, но о'чень ую'тный {дом}.","It’s a small but very cosy home."]],
  tf:[["В кварти'ре три ко'мнаты.","There are three rooms in the flat.",false,"В кварти'ре две ко'мнаты."],["В ко'мнате есть крова'ть.","There’s a bed in the room.",true],["Окно' ма'ленькое.","The window is small.",false,"Окно' большо'е."],["Ве'чером я чита'ю кни'гу.","In the evening I read a book.",true]]},
 {id:'city',topic:'city',title:"Мой го'род",en:'My town',
  sents:[["Мой {го'род} не о'чень большо'й, но краси'вый.","My town isn’t very big, but it’s beautiful."],["В це'нтре есть {парк} и {музе'й}.","In the centre there’s a park and a museum."],["На гла'вной {у'лице|у'лица} мно'го {кафе'}.","On the main street there are lots of cafés."],["Ря'дом с {до'мом|дом} есть большо'й {магази'н}.","Next to the house there’s a big shop."],["В суббо'ту мы гуля'ем в {па'рке|парк}.","On Saturday we go for a walk in the park."],["Пото'м мы обе'даем в {рестора'не|рестора'н}.","Then we have lunch in a restaurant."],["Ве'чером {у'лица} ти'хая и споко'йная.","In the evening the street is quiet and calm."]],
  tf:[["Го'род о'чень большо'й.","The town is very big.",false,"Го'род не о'чень большо'й, но краси'вый."],["В це'нтре есть музе'й.","There’s a museum in the centre.",true],["В суббо'ту мы гуля'ем в па'рке.","On Saturday we go for a walk in the park.",true],["Мы обе'даем в кафе'.","We have lunch in a café.",false,"Мы обе'даем в рестора'не."]]},
 {id:'transport',topic:'transport',title:"В доро'ге",en:'Getting around',
  sents:[["Я живу' в Москве'.","I live in Moscow."],["На рабо'ту я е'зжу на {метро'}.","I go to work by metro."],["{Метро'} — э'то бы'стро и удо'бно.","The metro is fast and convenient."],["Мой брат е'здит на {маши'не|маши'на}.","My brother goes by car."],["А ма'ма лю'бит {авто'бус}: там мо'жно чита'ть.","And mum likes the bus: you can read there."],["Ле'том мы е'дем на {мо'ре} на {по'езде|по'езд}.","In summer we go to the sea by train."],["А в Пари'ж мы лети'м на {самолёте|самолёт}.","And we fly to Paris by plane."],["Е'сли я опа'здываю, я беру' {такси'}.","If I’m late, I take a taxi."]],
  tf:[["На рабо'ту я е'зжу на авто'бусе.","I go to work by bus.",false,"На рабо'ту я е'зжу на метро'."],["Брат е'здит на маши'не.","My brother goes by car.",true],["Ле'том мы е'дем на мо'ре на по'езде.","In summer we go to the sea by train.",true],["В Пари'ж мы е'дем на маши'не.","We go to Paris by car.",false,"В Пари'ж мы лети'м на самолёте."]]},
 {id:'clothes',topic:'clothes',title:"Что наде'ть?",en:'What to wear?',
  sents:[["Сего'дня у мое'й {подру'ги|подру'га} {пра'здник}.","Today my friend is having a party."],["Что наде'ть? Вот моё но'вое {пла'тье}.","What should I wear? Here’s my new dress."],["Оно' кра'сное и о'чень краси'вое.","It’s red and very pretty."],["А вот {ю'бка} и бе'лая {руба'шка}.","And here’s a skirt and a white shirt."],["Нет, я надева'ю пла'тье!","No, I’m putting on the dress!"],["На у'лице хо'лодно, поэ'тому я беру' {ку'ртку|ку'ртка}.","It’s cold outside, so I’m taking a jacket."],["Где моя' {су'мка}? А, вот она'!","Where’s my bag? Oh, here it is!"],["Я смотрю' на {часы'}: пора' идти'!","I look at my watch: time to go!"]],
  tf:[["Пла'тье кра'сное.","The dress is red.",true],["Руба'шка чёрная.","The shirt is black.",false,"Руба'шка бе'лая."],["На у'лице тепло'.","It’s warm outside.",false,"На у'лице хо'лодно."],["Я надева'ю пла'тье.","I’m putting on the dress.",true]]},
 {id:'body',topic:'body',title:"У врача'",en:'At the doctor’s',
  sents:[["Сего'дня я не иду' в {шко'лу|шко'ла}.","Today I’m not going to school."],["У меня' боли'т {голова'}.","I have a headache."],["И ещё боли'т {у'хо}.","And my ear hurts too."],["Ма'ма говори'т: «Иди' к {врачу'|врач}!»","Mum says: “Go to the doctor!”"],["{Врач} смо'трит мои' {глаза'|глаз}, {нос} и {у'ши|у'хо}.","The doctor looks at my eyes, nose and ears."],["Он говори'т: «Э'то просту'да. Пе'йте {чай} и спи'те».","He says: “It’s a cold. Drink tea and sleep.”"],["Ве'чером {голова'} уже' не боли'т.","By the evening my head doesn’t hurt any more."]],
  tf:[["У меня' боли'т нога'.","My leg hurts.",false,"У меня' боли'т голова' и у'хо."],["Врач смо'трит глаза' и нос.","The doctor looks at my eyes and nose.",true],["Э'то грипп.","It’s the flu.",false,"Э'то просту'да."],["Ве'чером голова' не боли'т.","In the evening my head doesn’t hurt.",true]]},
 {id:'nature',topic:'nature',title:"Ле'то и зима'",en:'Summer and winter',
  sents:[["Ле'том у нас тепло'.","In summer it’s warm here."],["Све'тит {со'лнце}, и мы е'дем на {мо'ре}.","The sun is shining, and we go to the sea."],["Ря'дом есть {река'}, ти'хая и краси'вая.","There’s a river nearby, quiet and beautiful."],["Везде' {дере'вья|де'рево} и {цветы'|цвето'к}.","There are trees and flowers everywhere."],["Зимо'й у нас хо'лодно.","In winter it’s cold here."],["Везде' лежи'т {снег}.","There’s snow everywhere."],["О'сенью ча'сто идёт {дождь}.","In autumn it often rains."],["А я люблю' и ле'то, и зи'му!","And I love both summer and winter!"]],
  tf:[["Ле'том у нас хо'лодно.","In summer it’s cold here.",false,"Ле'том у нас тепло'."],["Мы е'дем на мо'ре.","We go to the sea.",true],["Зимо'й везде' лежи'т снег.","In winter there’s snow everywhere.",true],["О'сенью ча'сто идёт снег.","In autumn it often snows.",false,"О'сенью ча'сто идёт дождь."]]},
 {id:'animals',topic:'animals',title:"На'ши живо'тные",en:'Our pets',
  sents:[["У нас до'ма есть {соба'ка}, {ко'шка} и {пти'ца}.","At home we have a dog, a cat and a bird."],["Соба'ку зову'т Рекс. Он большо'й и весёлый.","The dog is called Rex. He’s big and cheerful."],["{Ко'шку|ко'шка} зову'т Му'ся. Она' ма'ленькая и бе'лая.","The cat is called Musya. She’s small and white."],["Му'ся лю'бит {молоко'} и {ры'бу|ры'ба}.","Musya loves milk and fish."],["{Пти'ца} пое'т ка'ждое {у'тро}.","The bird sings every morning."],["У ба'бушки то'же есть {кот}. Его' зову'т Ба'рсик.","Grandma has a cat too. He’s called Barsik."]],
  tf:[["Соба'ку зову'т Рекс.","The dog is called Rex.",true],["Му'ся — соба'ка.","Musya is a dog.",false,"Му'ся — ко'шка."],["Му'ся лю'бит ры'бу.","Musya loves fish.",true],["Пти'ца пое'т ве'чером.","The bird sings in the evening.",false,"Пти'ца пое'т ка'ждое у'тро."]]},
 {id:'day',topic:'time',title:"Мой день",en:'My day',
  sents:[["Мой {день} начина'ется в семь {часо'в|час}.","My day starts at seven o’clock."],["У'тром я пью {ко'фе} и чита'ю но'вости.","In the morning I drink coffee and read the news."],["Я рабо'таю с девяти' до пяти'.","I work from nine to five."],["{Ве'чер} — моё люби'мое {вре'мя}.","Evening is my favourite time."],["Ве'чером я гуля'ю, смотрю' фильм и'ли чита'ю {кни'гу|кни'га}.","In the evening I go for a walk, watch a film or read a book."],["В {неде'ле|неде'ля} семь {дней|день}, а в {году'|год} двена'дцать {ме'сяцев|ме'сяц}.","There are seven days in a week and twelve months in a year."],["{Ночь}. Пора' спать. Споко'йной но'чи!","It’s night. Time to sleep. Good night!"]],
  tf:[["Мой день начина'ется в во'семь.","My day starts at eight.",false,"Мой день начина'ется в семь часо'в."],["Я рабо'таю с девяти' до пяти'.","I work from nine to five.",true],["Ве'чер — моё люби'мое вре'мя.","Evening is my favourite time.",true],["В неде'ле шесть дней.","There are six days in a week.",false,"В неде'ле семь дней."]]},
 {id:'school',topic:'study',title:"В шко'ле",en:'At school',
  sents:[["Э'то на'ша {шко'ла}.","This is our school."],["На'шего {учи'теля|учи'тель} зову'т Ива'н Петро'вич.","Our teacher is called Ivan Petrovich."],["На {уро'ке|уро'к} мы чита'ем, пи'шем и говори'м по-ру'сски.","In class we read, write and speak Russian."],["У меня' есть {кни'га}, {тетра'дь}, {ру'чка} и {каранда'ш}.","I have a book, a notebook, a pen and a pencil."],["Учи'тель задаёт {вопро'с}, а я отвеча'ю.","The teacher asks a question, and I answer."],["По'сле уро'ков я игра'ю на {компью'тере|компью'тер}.","After school I play on the computer."],["Мой брат — {студе'нт}. Он у'чится в {университе'те|университе'т}.","My brother is a student. He studies at university."]],
  tf:[["Учи'теля зову'т Ива'н Петро'вич.","The teacher is called Ivan Petrovich.",true],["У меня' есть ру'чка.","I have a pen.",true],["По'сле уро'ков я гуля'ю в па'рке.","After school I go for a walk in the park.",false,"По'сле уро'ков я игра'ю на компью'тере."],["Брат у'чится в шко'ле.","My brother studies at school.",false,"Брат у'чится в университе'те."]]}
];
const MARK=/\{([^{}|]+)(?:\|([^{}]+))?\}/g;
TEXTS.forEach(T=>{
  T.title=S(T.title);
  T.sents=T.sents.map(([ru,en])=>{const raw=S(ru),marks=[];raw.replace(MARK,(m,f,l)=>{marks.push({form:f,lemma:l||f.toLowerCase()});return m;});return {raw,en,marks,text:raw.replace(MARK,'$1')};});
  T.lemmas=[...new Set(T.sents.flatMap(s=>s.marks.map(m=>m.lemma)))];
  T.tf=T.tf.map(([ru,en,ok,fix])=>({ru:S(ru),en,ok,fix:fix?S(fix):'',t:T}));
});

/* ============ HELPERS ============ */
const store={get(k,d){try{const v=localStorage.getItem('tx_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('tx_'+k,JSON.stringify(v))}catch(e){}}};
let xp=store.get('xp',0), done=store.get('done',{}), trOn=store.get('tr',false);
let curText=null, curGame=null;
const GAMES=[['tf','✅','Да или нет?'],['gap','🧩','Missing word'],['order','🔢','Story order']];
function markDone(t,g){const a=new Set(done[t]||[]);a.add(g);done[t]=[...a];store.set('done',done);
  const b=$(`#tabs [data-k="${g}"]`);if(b&&!b.textContent.includes('✓'))b.textContent+=' ✓';}
/* A sentence with its nouns as buttons, or (with blankIdx) with one noun hidden */
function sentHTML(s,blankIdx){let k=-1;return esc(s.raw).replace(MARK,(m,f,l)=>{k++;
  if(blankIdx!=null)return k===blankIdx?`<span class="blank" id="blank">${f}</span>`:f;
  const lm=l||f.toLowerCase(),n=NOUN[lm];return `<button class="nw" data-l="${lm}" data-f="${f}" style="--gc:${TOPICS[n.topic].c}">${f}</button>`;});}
function addXP(n){xp+=n;store.set('xp',xp);const el=$('#xp');el.textContent='★ '+xp+' XP';el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump');}
function burst(){
  const cols=['#fe98c0','#80eb3d','#3dd0eb','#eb583d','#ffe14d'];
  for(let i=0;i<26;i++){const s=document.createElement('span');s.className='burst';s.textContent=pick(['✦','★','●','✸']);
    s.style.left=(innerWidth/2)+'px';s.style.top=(innerHeight/2)+'px';s.style.color=pick(cols);
    s.style.setProperty('--dx',(Math.random()*700-350)+'px');s.style.setProperty('--dy',(Math.random()*600-380)+'px');s.style.setProperty('--r',(Math.random()*720-360)+'deg');
    document.body.appendChild(s);setTimeout(()=>s.remove(),1400);}
}
function resultMsg(r){return S(r>=.9?"Отли'чно!":r>=.7?"Хорошо'!":r>=.4?"Неплохо'!":"Ещё раз!");}
function results(el,score,total,review,again){
  const r=score/total;if(r>=.7)burst();addXP(score);
  if(r>=.7&&curText&&curGame)markDone(curText,curGame);
  el.innerHTML=`<div class="stage stage--pink"><p class="result__msg">${resultMsg(r)}</p><div class="result__big">${score}/${total}</div>
    ${review.length?`<p><b>Review these:</b></p><div class="review">${review.map(x=>`<div>${x}</div>`).join('')}</div>`:'<p><b>Perfect round!</b></p>'}
    <div class="actions"><button class="btn btn--ghost" id="again">New round</button></div></div>`;
  $('#again').onclick=again;
}
function mcRound({stage,id,total,make,render}){
  let i=0,score=0,review=[],qs=make();const n=()=>Math.min(total,qs.length);
  const next=()=>{
    $('#'+id+'Score').textContent=`${score} / ${n()}`;$('#'+id+'Fill').style.width=(i/n()*100)+'%';
    if(i>=n()){results($(stage),score,n(),review,()=>{i=0;score=0;review=[];qs=make();next();});return;}
    render(qs[i],i,i===n()-1,(ok,rev)=>{if(ok)score++;else if(rev)review.push(rev);$('#'+id+'Score').textContent=`${score} / ${n()}`;},()=>{i++;next();});
  };
  next();
}
function wireChoices(isRight,onAnswer){
  $$('.choice').forEach(b=>b.onclick=()=>{
    if(b.disabled)return;const ok=isRight(b);
    $$('.choice').forEach(x=>{x.disabled=true;if(isRight(x))x.classList.add('ok');});
    if(!ok)b.classList.add('bad');
    onAnswer(ok);$('#nextWrap').style.visibility='visible';$('#nextBtn').focus();
  });
}
const nextBtn=last=>`<div class="actions" id="nextWrap" style="visibility:hidden"><button class="btn btn--green" id="nextBtn">${last?'Results →':'Next →'}</button></div>`;
const bar=id=>`<div class="game__bar"><div class="progress"><div class="progress__fill" id="${id}Fill"></div></div><span class="score" id="${id}Score"></span></div>`;
function keyChoices(){const key=e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT')return;const k=+e.key;if(k>=1&&k<=5){const b=$$('.choice')[k-1];if(b&&!b.disabled)b.click();}else if(e.key==='Enter'){const nb=$('#nextBtn');if(nb&&$('#nextWrap').style.visibility==='visible'){e.preventDefault();nb.click();}}};document.addEventListener('keydown',key);cleanup=()=>document.removeEventListener('keydown',key);}

/* ============ ROUTER ============ */
let route='home',cleanup=null;const VIEWS={};
function go(){
  if(cleanup){cleanup();cleanup=null;}
  const h=location.hash.slice(1);route=VIEWS[h]?h:'home';
  $$('.nav__link').forEach(a=>a.classList.toggle('is-active',a.getAttribute('href')==='#'+route));
  curText=null;curGame=null;
  VIEWS[route]($('#view'));scrollTo(0,0);
}
addEventListener('hashchange',go);
function shell(el,title,sub,inner){el.innerHTML=S(`<section class="section"><div class="container"><h1 class="heading">${title}</h1><p class="lead">${sub}</p>${inner}</div></section>`);}
$('#modalClose').onclick=()=>$('#modal').classList.remove('is-open');

/* ============ HOME ============ */
VIEWS.home=el=>{
  const words=TEXTS.map(T=>`${TOPICS[T.topic].e} ${T.title}`);
  const track=`<div class="marquee__track" aria-hidden="true">${words.map(w=>`<span>${esc(w)}</span><span class="marquee__star">✦</span>`).join('')}</div>`;
  const nouns=new Set(TEXTS.flatMap(T=>T.lemmas)).size;
  el.innerHTML=`
  <section class="hero-wrap"><div class="container"><div class="hero">
    <div class="hero__media">
      <div class="hero__avatar">📖</div>
      <span class="hero__sticker2">${S("чита'й!")}</span>
      <span class="hero__sticker">A1 ✦ texts</span>
    </div>
    <div>
      <span class="hero__chip">Boqkova Teach</span>
      <h1 class="hero__title">short texts</h1>
      <p class="hero__lead">Eleven little stories about family, food, home, the city and more, all built from the nouns you learned in <b>Noun Gym</b>. Read a text, tap any highlighted noun to check it, then play three small games. <span class="ru">${S("Чита'ем по-ру'сски!")}</span></p>
      <div class="hero__stats">
        <span class="chip" style="background:var(--pink)">📖 ${TEXTS.length} texts</span>
        <span class="chip">${nouns} nouns from Noun Gym</span>
        <span class="chip" style="background:var(--yellow)">3 games per text</span>
        <span class="chip" style="background:var(--green)">+ mixed quiz</span>
      </div>
      <div class="actions" style="justify-content:flex-start;margin-top:26px">
        <a class="btn" href="#${TEXTS[0].id}">Read the first text →</a>
        <a class="btn btn--ghost" href="#mix">Mixed quiz</a>
      </div>
    </div>
  </div></div></section>
  <div class="marquee">${track}${track}</div>
  <section class="section"><div class="container">
    <h2 class="heading">Pick a text</h2>
    <p class="lead">Each text goes with one Noun Gym topic. After reading, play <b>Да или нет?</b>, <b>Missing word</b> and <b>Story order</b>. Finished games get a ✓.</p>
    <div class="grid">${TEXTS.map((T,i)=>{const d=(done[T.id]||[]).length;return `
      <a class="mode" href="#${T.id}">
        <div class="mode__banner" style="--c:${TOPICS[T.topic].c}"><span class="mode__emoji">${TOPICS[T.topic].e}</span><span class="mode__num">${String(i+1).padStart(2,'0')}</span></div>
        <div class="mode__body"><h3 class="mode__title ru">${T.title}</h3><p class="mode__sum"><b>${T.en}</b> · ${T.sents.length} sentences · ${T.lemmas.length} nouns · topic: ${TOPICS[T.topic].en}</p><p class="mode__sum">${d?`✓ ${d} of 3 games done`:'3 small games after the text'}</p><span class="mode__go">Read →</span></div>
      </a>`;}).join('')}
      <a class="mode" href="#mix">
        <div class="mode__banner" style="--c:var(--red)"><span class="mode__emoji">🎲</span><span class="mode__num">${String(TEXTS.length+1).padStart(2,'0')}</span></div>
        <div class="mode__body"><h3 class="mode__title">Mixed quiz</h3><p class="mode__sum">Да или нет? Statements from all ${TEXTS.length} texts. How much do you remember?</p><span class="mode__go">Play →</span></div>
      </a>
    </div>
  </div></section>`;
};

/* ============ ONE TEXT: read + three games ============ */
const TABS=[['read','📖 Read'],...GAMES.map(([k,e,t])=>[k,`${e} ${t}`])];
TEXTS.forEach((T,idx)=>{
  VIEWS[T.id]=el=>{
    curText=T.id;
    const nx=TEXTS[idx+1],tp=TOPICS[T.topic];
    shell(el,`${tp.e} ${T.title}`,`<b>${T.en}</b> · Noun Gym topic: ${tp.en} (<span class="ru">${tp.ru}</span>). Read the text, tap the highlighted nouns, then play the three games.`,`
      <div class="toggle-row tabs" id="tabs">${TABS.map(([k,t],j)=>`<button class="btn btn--sm ${j?'btn--ghost':''}" data-k="${k}">${t}${(done[T.id]||[]).includes(k)?' ✓':''}</button>`).join('')}</div>
      <div id="tabStage"></div>
      <div class="actions" style="margin-top:40px">${nx?`<a class="btn btn--ghost" href="#${nx.id}">Next text: ${nx.en} →</a>`:`<a class="btn btn--ghost" href="#mix">Mixed quiz →</a>`}</div>`);
    const setTab=k=>{
      if(cleanup){cleanup();cleanup=null;}
      curGame=k==='read'?null:k;
      $$('#tabs .btn').forEach(b=>b.classList.toggle('btn--ghost',b.dataset.k!==k));
      TAB[k](T,$('#tabStage'),setTab);
    };
    $$('#tabs .btn').forEach(b=>b.onclick=()=>setTab(b.dataset.k));
    setTab('read');
  };
});
const TAB={};

/* Read */
TAB.read=(T,st,setTab)=>{
  const tp=TOPICS[T.topic];
  st.innerHTML=`<div class="story${trOn?'':' hide-tr'}" id="story">
      <div class="story__bar"><span class="chip" style="background:${tp.c}">${tp.e} ${tp.en}</span><button class="btn btn--sm btn--ghost" id="trBtn">${trOn?'Hide':'Show'} English</button></div>
      ${T.sents.map(s=>`<p class="sent"><span class="ru">${sentHTML(s)}</span><span class="tr">${esc(s.en)}</span></p>`).join('')}
    </div>
    <div class="winfo" id="winfo">👆 Tap a highlighted noun to see what it means.</div>
    <h2 class="subhead">Nouns in this text</h2>
    <div class="bank">${T.lemmas.map(l=>NOUN[l]).map(n=>`<span style="--gc:${TOPICS[n.topic].c}"><b class="ru">${n.e?n.e+' ':''}${esc(n.w)}</b> ${esc(n.en)}</span>`).join('')}</div>
    <div class="actions" style="margin-top:28px"><button class="btn btn--green" id="toGame">Play: Да или нет? →</button></div>`;
  $('#trBtn').onclick=()=>{trOn=!trOn;store.set('tr',trOn);$('#story').classList.toggle('hide-tr',!trOn);$('#trBtn').textContent=(trOn?'Hide':'Show')+' English';};
  $$('.nw').forEach(b=>b.onclick=()=>{
    const n=NOUN[b.dataset.l],f=b.dataset.f;$$('.nw').forEach(x=>x.classList.toggle('is-on',x===b));
    $('#winfo').innerHTML=`${n.e?`<span class="winfo__e">${n.e}</span>`:''}<span><b class="ru">${esc(n.w)}</b> = ${esc(n.en)} <span class="muted">· Noun Gym: ${TOPICS[n.topic].e} ${TOPICS[n.topic].en}</span>${f.toLowerCase()!==n.w?`<br><span class="muted">Here it’s <b class="ru">${esc(f)}</b>: the same noun with a different ending.</span>`:''}</span>`;
  });
  $('#toGame').onclick=()=>setTab('tf');
};

/* Да или нет? (also used by the mixed quiz) */
function tfRound(st,make,total,showText){
  st.innerHTML=`<div class="game">${bar('tf')}<div id="tfStage"></div></div>`;
  mcRound({stage:'#tfStage',id:'tf',total,make,render:(q,i,last,answer,next)=>{
    $('#tfStage').innerHTML=`<div class="stage">
      ${showText?`<p class="cue">${TOPICS[q.t.topic].e} <span class="ru">${q.t.title}</span> · ${q.t.en}</p>`:''}
      <p class="sentence sentence--sm">${esc(q.ru)}</p><p class="gloss" id="gl" style="visibility:hidden">${esc(q.en)}</p>
      <div class="choices">${[['yes','Да','true'],['no','Нет','false']].map(([k,w,d],j)=>`<button class="choice" data-o="${k}">${w}<small>${d} · ${j+1}</small></button>`).join('')}</div>
      <div class="feedback" id="fb"></div>${nextBtn(last)}</div>`;
    wireChoices(b=>(b.dataset.o==='yes')===q.ok,ok=>{
      answer(ok,`${esc(q.ru)} → <b>${q.ok?'Да':'Нет'}</b>${q.fix?` · ${esc(q.fix)}`:''}`);$('#gl').style.visibility='visible';
      $('#fb').innerHTML=q.ok?'<b>Да</b>: that’s what the text says.':`<b>Нет</b>. The text says: <span class="ru">${esc(q.fix)}</span>`;});
    $('#nextBtn').onclick=next;
  }});
  keyChoices();
}
TAB.tf=(T,st)=>tfRound(st,()=>shuffle(T.tf),T.tf.length,false);

/* Missing word: which noun did the text use? */
function gapItems(T){
  const out=[];
  T.sents.forEach(s=>{
    const idx=s.marks.map((m,k)=>m.form.toLowerCase()===m.lemma?k:-1).filter(k=>k>=0);if(!idx.length)return;
    const k=pick(idx),ans=s.marks[k].lemma;
    let pool=NOUNS.filter(n=>n.topic===NOUN[ans].topic&&!T.lemmas.includes(n.w));
    if(pool.length<2)pool=NOUNS.filter(n=>!T.lemmas.includes(n.w));
    out.push({s,k,ans,opts:shuffle([ans,...shuffle(pool).slice(0,2).map(n=>n.w)])});
  });
  return shuffle(out);
}
TAB.gap=(T,st)=>{
  st.innerHTML=`<p class="muted" style="font-weight:700;margin:0 0 16px">Which noun was in the text? Keys 1–3.</p><div class="game">${bar('gp')}<div id="gpStage"></div></div>`;
  mcRound({stage:'#gpStage',id:'gp',total:6,make:()=>gapItems(T),render:(q,i,last,answer,next)=>{
    $('#gpStage').innerHTML=`<div class="stage">
      <p class="sentence sentence--sm">${sentHTML(q.s,q.k)}</p><p class="gloss" id="gl" style="visibility:hidden">${esc(q.s.en)}</p>
      <div class="choices choices--3">${q.opts.map((o,j)=>`<button class="choice" data-o="${o}">${NOUN[o].e||''} ${o}<small>${esc(NOUN[o].en)} · ${j+1}</small></button>`).join('')}</div>
      <div class="feedback" id="fb"></div>${nextBtn(last)}</div>`;
    wireChoices(b=>b.dataset.o===q.ans,ok=>{
      answer(ok,esc(q.s.text));$('#blank').classList.add('filled');$('#gl').style.visibility='visible';
      $('#fb').innerHTML=`<span class="ru">${q.ans}</span> = ${esc(NOUN[q.ans].en)}`;});
    $('#nextBtn').onclick=next;
  }});
  keyChoices();
};

/* Story order */
TAB.order=(T,st)=>{
  let chosen=[],checked=false,order;
  do{order=shuffle(T.sents.map((_,k)=>k));}while(order.every((k,j)=>k===j));
  const empty='<span class="muted" style="font-weight:600">Your story appears here…</span>';
  st.innerHTML=`<div class="stage">
    <p class="scenario">Tap the sentences in the order of the text. Tap a sentence in your story to send it back.</p>
    <div class="tray" id="tray">${empty}</div>
    <div style="display:flex;flex-direction:column;gap:8px" id="pool">${order.map(k=>`<button class="tok" data-k="${k}">${esc(T.sents[k].text)}</button>`).join('')}</div>
    <div class="feedback" id="fb"></div>
    <div class="actions"><button class="btn btn--ghost btn--sm" id="clr">↺ Clear</button><button class="btn btn--green" id="chk">Check</button></div></div>`;
  const renderTray=()=>{$('#tray').innerHTML=chosen.length?chosen.map((k,j)=>`<button class="tok" data-j="${j}"><span class="n">${j+1}</span>${esc(T.sents[k].text)}</button>`).join(''):empty;
    $$('#tray .tok').forEach(b=>b.onclick=()=>{if(checked)return;const k=chosen.splice(+b.dataset.j,1)[0];$(`#pool .tok[data-k="${k}"]`).classList.remove('used');renderTray();});};
  $$('#pool .tok').forEach(b=>b.onclick=()=>{if(checked)return;b.classList.add('used');chosen.push(+b.dataset.k);renderTray();});
  $('#clr').onclick=()=>{if(checked)return;chosen=[];$$('#pool .tok').forEach(b=>b.classList.remove('used'));renderTray();};
  $('#chk').onclick=()=>{
    if(checked){TAB.order(T,st);return;}
    if(chosen.length<T.sents.length){$('#fb').textContent='Use all the sentences first!';return;}
    checked=true;const ok=chosen.every((k,j)=>k===j);
    $('#tray').classList.add(ok?'ok':'bad');
    if(ok){addXP(5);burst();markDone(T.id,'order');$('#fb').innerHTML=S("Молоде'ц! ✦ Perfect order.");}
    else{const right=chosen.filter((k,j)=>k===j).length;$('#fb').innerHTML=`${right} of ${T.sents.length} in the right place. The text goes like this:<div class="review">${T.sents.map((s,j)=>`<div>${j+1}. ${esc(s.text)}</div>`).join('')}</div>`;}
    $('#chk').textContent='Try again ↻';
  };
};

/* ============ MIXED QUIZ ============ */
VIEWS.mix=el=>{
  shell(el,'Mixed quiz','Statements from all the texts: is it true (<b>да</b>) or not (<b>нет</b>)? Keys 1–2.','<div id="mixStage"></div>');
  tfRound($('#mixStage'),()=>shuffle(TEXTS.flatMap(T=>T.tf)),12,true);
};

/* ============ INIT ============ */
$('#xp').textContent='★ '+xp+' XP';
$('#footRu').textContent=S("Чита'йте с удово'льствием!");
go();
