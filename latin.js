/**
 * latin.js — 25 вопросов по латинскому языку для медиков.
 * Формат: QUESTIONS = [ { question, options:[a,b,c,d], correct:0..3, explanation }, ... ]
 */
var QUESTIONS = [

  /* 1 */
  {
    question: 'Как переводится латинское слово "os, ossis"?',
    options: [
      'Рот',
      'Кость',
      'Орган',
      'Сосуд'
    ],
    correct: 1,
    explanation: '"Os, ossis" (средний род, III склонение) — кость. Не следует путать с "os,oris" (средний род, III склонение) — рот. Пример: os femoris — бедренная кость.'
  },

  /* 2 */
  {
    question: 'Как переводится латинское слово "vena"?',
    options: [
      'Артерия',
      'Вена',
      'Капилляр',
      'Сосуд'
    ],
    correct: 1,
    explanation: '"Vena, ae" (женский род, I склонение) — вена. Пример: vena cephalica — лучевая (cephalica) вена, vena jugularis — яремная вена.'
  },

  /* 3 */
  {
    question: 'Какой падеж отвечает на вопрос "Кому? Чему?"?',
    options: [
      'Родительный (genitivus)',
      'Дательный (dativus)',
      'Винительный (accusativus)',
      'Творительный (ablativus)'
    ],
    correct: 1,
    explanation: 'Дательный падеж (dativus) отвечает на вопросы "cui? cui rei?" — кому? чему?. Пример: medicus aegrotō — врач больному (cui?).'
  },

  /* 4 */
  {
    question: 'Как переводится "cor, cordis"?',
    options: [
      'Голова',
      'Сердце',
      'Печень',
      'Лёгкое'
    ],
    correct: 1,
    explanation: '"Cor, cordis" (средний род, III склонение) — сердце. Пример: cor sinistrum — левое сердце, cor dextrum — правое сердце.'
  },

  /* 5 */
  {
    question: 'Какое слово означает "правый" на латинском языке?',
    options: [
      'Sinister',
      'Dexter',
      'Leftus',
      'Rectus'
    ],
    correct: 1,
    explanation: '"Dexter, tra, trum" — правый. Пример: brachium dextrum — правая рука. "Sinister" — левый, "rectus" — прямой.'
  },

  /* 6 */
  {
    question: 'Как переводится "pulus, i" в медицинском контексте?',
    options: [
      'Пульс',
      'Порода',
      'Пленка',
      'Перепонка'
    ],
    correct: 0,
    explanation: 'В вопросе опечатка, имеется в виду "pulsus, us" — пульс. Пример: pulsus radialis — лучевой пульс. Пульс — ритмические колебания стенок сосудов, связанные с сердечными сокращениями.'
  },

  /* 7 */
  {
    question: 'Какое латинское слово означает "голова"?',
    options: [
      'Caput, capitis',
      'Crinis, crinis',
      'Cervix, cervicis',
      'Frons, frontis'
    ],
    correct: 0,
    explanation: '"Caput, capitis" (средний род, III склонение) — голова. Пример: caput humanum — голова человека. Crinis — волос, cervix — шея, frons — лоб.'
  },

  /* 8 */
  {
    question: 'Как переводится "sinister, tra, trum"?',
    options: [
      'Правый',
      'Левый',
      'Прямой',
      'Косой'
    ],
    correct: 1,
    explanation: '"Sinister, tra, trum" — левый. Пример: pulmon sinister — левое лёгкое. "Dexter" — правый, "rectus" — прямой, "obliquus" — косой.'
  },

  /* 9 */
  {
    question: 'Какое склонение имеет слово "hepar, hepatis"?',
    options: [
      'I склонение',
      'II склонение',
      'III склонение',
      'IV склонение'
    ],
    correct: 2,
    explanation: '"Hepar, hepatis" (средний род, III склонение) — печень. III склонение характеризуется тому в родительном падеже на -is. Пример: hepatitis — воспаление печени.'
  },

  /* 10 */
  {
    question: 'Как переводится "aorta"?',
    options: [
      'Вена',
      'Аорта',
      'Артерия',
      'Капилляр'
    ],
    correct: 1,
    explanation: '"Aorta, ae" (женский род, I склонение) — аорта. Крупнейшая артерия, отходящая от левого желудочка сердца. Несёт артериальную кровь ко всем органам и тканям.'
  },

  /* 11 */
  {
    question: 'Какое слово означает "лёгкое" на латинском?',
    options: [
      'Pulmo,onis',
      'Pulsus,us',
      'Pus,puris',
      'Plasma,atis'
    ],
    correct: 0,
    explanation: '"Pulmo, pulmonis" (мужской род, III склонение) — лёгкое. Пример: pulmon dextrum — правое лёгкое. Не следует путать с "pulsus" (пульс), "pus" (гной), "plasma" (плазма).'
  },

  /* 12 */
  {
    question: 'Как переводится "superior, us, um"?',
    options: [
      'Нижний',
      'Верхний',
      'Внутренний',
      'Наружный'
    ],
    correct: 1,
    explanation: '"Superior, us, um" (прилагательное I–II склонения) — верхний. Пример: brachium superius — верхняя часть руки. "Inferior" — нижний, "internus" — внутренний, "externus" — наружный.'
  },

  /* 13 */
  {
    question: 'Какое латинское слово означает "гной"?',
    options: [
      'Pulsus',
      'Pus, puris',
      'Plasma',
      'Pulmo'
    ],
    correct: 1,
    explanation: '"Pus, puris" (средний род, III склонение) — гной. Пример: cum puris — с гноем. Не следует путать с pulmo (лёгкое), pulsus (пульс), plasma (плазма).'
  },

  /* 14 */
  {
    question: 'Как переводится "lateralis, e"?',
    options: [
      'Средний',
      'Боковой',
      'Задний',
      'Передний'
    ],
    correct: 1,
    explanation: '"Lateralis, e" (прилагательное III склонения) — боковой. Пример: facies lateralis — боковая поверхность. "Medialis" — средний, "posterior" — задний, "anterior" — передний.'
  },

  /* 15 */
  {
    question: 'Какое слово означает "желудок" на латинском?',
    options: [
      'Intestinum',
      'Gaster, gastris',
      'Hepar',
      'Ren'
    ],
    correct: 1,
    explanation: '"Gaster, gastris" (мужской род, III склонение) — желудок. Пример: gastritis — воспаление желудка. Intestinum — кишка, hepar — печень, ren — почка.'
  },

  /* 16 */
  {
    question: 'Как переводится "posterior, us, um"?',
    options: [
      'Передний',
      'Задний',
      'Верхний',
      'Нижний'
    ],
    correct: 1,
    explanation: '"Posterior, us, um" — задний,后面的. Пример: pars posterior — задняя часть. "Anterior" — передний, "superior" — верхний, "inferior" — нижний.'
  },

  /* 17 */
  {
    question: 'Какое латинское слово означает "кишка"?',
    options: [
      'Gaster',
      'Intestinum, i',
      'Hepar',
      'Ventriculus'
    ],
    correct: 1,
    explanation: '"Intestinum, i" (средний род, II склонение) — кишка. Пример: intestinum tenue — тонкая кишка, intestinum crassum — толстая кишка.'
  },

  /* 18 */
  {
    question: 'Как переводится "magnus, a, um"?',
    options: [
      'Малый',
      'Большой',
      'Средний',
      'Длинный'
    ],
    correct: 1,
    explanation: '"Magnus, a, um" — большой. Пример: musculus magnus — большая мышца. "Parvus" — малый, "medius" — средний, "longus" — длинный.'
  },

  /* 19 */
  {
    question: 'Какое слово означает "почка" на латинском?',
    options: [
      'Hepar',
      'Ren, renis',
      'Vesica',
      'Ureter'
    ],
    correct: 1,
    explanation: '"Ren, renis" (мужской род, III склонение) — почка. Пример: rens dexter — правая почка, rens sinister — левая почка. Hepar — печень, vesica — пузырь, ureter — мочеточник.'
  },

  /* 20 */
  {
    question: 'Как переводится "profundus, a, um"?',
    options: [
      'Поверхностный',
      'Глубокий',
      'Широкий',
      'Узкий'
    ],
    correct: 1,
    explanation: '"Profundus, a, um" — глубокий. Пример: arteria profunda — глубокая артерия. "Superficialis" — поверхностный, "latus" — широкий, "angustus" — узкий.'
  },

  /* 21 */
  {
    question: 'Какое латинское слово означает "пузырь"?',
    options: [
      'Ren',
      'Vesica, ae',
      'Ureter',
      'Hepar'
    ],
    correct: 1,
    explanation: '"Vesica, ae" (женский род, I склонение) — пузырь. Пример: vesica urinaria — мочевой пузырь. Ren — почка, ureter — мочеточник, hepar — печень.'
  },

  /* 22 */
  {
    question: 'Как переводится "bilateralis, e"?',
    options: [
      'Односторонний',
      'Двусторонний',
      'Трёхсторонний',
      'Четырёхсторонний'
    ],
    correct: 1,
    explanation: '"Bilateralis, e" — двусторонний. "Bi-" — приставка, означающая "два". Пример: processus bilateralis — двусторонний процесс. "Unilateralis" — односторонний, "trilateralis" — трёхсторонний.'
  },

  /* 23 */
  {
    question: 'Какое латинское слово означает "мышца"?',
    options: [
      'Os',
      'Musculus, i',
      'Ligamentum',
      'Tendinum'
    ],
    correct: 1,
    explanation: '"Musculus, i" (мужской род, II склонение) — мышца. Пример: musculus biceps brachii — двуглавая мышца плеча. Os — кость, ligamentum — связка, tendinum — сухожилие.'
  },

  /* 24 */
  {
    question: 'Как переводится "dexter, tra, trum"?',
    options: [
      'Левый',
      'Правый',
      'Прямой',
      'Косой'
    ],
    correct: 1,
    explanation: '"Dexter, tra, trum" — правый. Пример: arteria dexter — правая артерия. "Sinister" — левый, "rectus" — прямой, "obliquus" — косой.'
  },

  /* 25 */
  {
    question: 'Какое латинское слово означает "связка"?',
    options: [
      'Musculus',
      'Ligamentum, i',
      'Tendinum',
      'Cartilago'
    ],
    correct: 1,
    explanation: '"Ligamentum, i" (средний род, II склонение) — связка. Пример: ligamentum collaterale — коллатеральная связка. Musculus — мышца, tendinum — сухожилие, cartilago — хрящ.'
  }

];
