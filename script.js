const questions = [
  { author: 'Лиана', text: 'Какой город считается родиной традиции украшать новогоднюю ёлку?', options: ['Париж', 'Берлин', 'Лондон', 'Вена'], correct: 1 },
  { author: 'Даша', text: 'Какой документ Дед Мороз проверяет перед Новым годом внимательнее всего?', options: ['Медицинскую страховку', 'Список добрых дел', 'Чек из магазина подарков', 'Расписание уроков'], correct: 1 },
  { author: 'Даша', text: 'Какое «топливо» нужно Деду Морозу, чтобы объехать все города и школы за одну ночь?', options: ['Бензин', 'Волшебство и молоко с печеньем, оставленный детьми', 'Уголь', 'Батарейки'], correct: 1 },
  { author: 'Самаана', text: 'Он всегда перед нами, но его нельзя увидеть. Что это?', options: ['Прошлое', 'Настоящее', 'Будущее', 'Воспоминание'], correct: 2 },
  { author: 'Самаана', text: 'Он не имеет крыльев, но летает; не имеет рта, но свистит; не имеет рук, но деревья гнёт. Что это?', options: ['Дождь', 'Ветер', 'Снег', 'Гром'], correct: 1 },
  { author: 'Тимур', text: 'Как звучит настоящее имя Санта-Клауса?', options: ['Святой Николай', 'Святой Патрик', 'Святой Валентин', 'Святой Георгий'], correct: 0 },
  { author: 'Гоша', text: 'Как зовут якутского Деда Мороза?', options: ['Юрюнг Айыы Тойон', 'Чысхаан', 'Эллей Боотур', 'Тыгын Дархан'], correct: 1 },
  { author: 'Авелина', text: 'Как зовут персонажа, приносящего подарки детям во Франции?', options: ['Бефана', 'Крампус', 'Пер-Ноэль', 'Йоулупукки'], correct: 2 },
  { author: 'Милена', text: 'Этот учитель держит у себя в кабинете волшебный стеклянный прибор Снежной королевы, через который даже крошечная еловая иголка или снежинка кажется огромной, как целый лес. Чей это прибор?', options: ['Саргылана Николаевна', 'Варвара Дмитриевна', 'Луиза Николаевна', 'Алёна Александровна'], correct: 4 },
  { author: 'Милена', text: 'У этого учителя в кабинете хранится главный новогодний шар — внутри него не падает снег, зато поместились все материки, океаны и даже Северный полюс, где живёт Санта. Кому принадлежит этот шар?', options: ['Саргылана Николаевна', 'Варвара Дмитриевна', 'Луиза Николаевна', 'Алёна Александровна'], correct: 3 },
  { author: 'Милена', text: 'У этого учителя есть волшебная «машина времени» в бумажном переплёте. Стоит её открыть — и сразу узнаешь, кто и когда придумал наряжать ёлку, и как праздновали Новый год цари и императоры много веков назад. Кому принадлежит эта вещь?
', options: ['Саргылана Николаевна', 'Варвара Дмитриевна', 'Луиза Николаевна', 'Алёна Александровна'], correct: 2 },
  { author: 'Дамир', text: 'Какой Анти-Санта злей?', options: ['Крампус', 'Гринч', 'Фрау Перхта', 'Белсникель'], correct: 1 }
];

const $ = (id) => document.getElementById(id);
const screens = { start: $('start-screen'), quiz: $('quiz-screen'), final: $('final-screen') };
const letters = ['А', 'Б', 'В', 'Г'];
let current = 0;
let score = 0;
let answered = false;

function showScreen(name) {
  Object.values(screens).forEach((screen) => { screen.hidden = true; screen.classList.remove('active'); });
  screens[name].hidden = false;
  requestAnimationFrame(() => screens[name].classList.add('active'));
}

function renderQuestion() {
  const question = questions[current];
  answered = false;
  $('question-number').textContent = current + 1;
  $('author').textContent = `Вопрос от: ${question.author}`;
  $('question-text').textContent = question.text;
  $('score').textContent = score;
  $('progress-value').style.width = `${((current + 1) / questions.length) * 100}%`;
  $('answer-result').textContent = '';
  $('answer-result').className = 'answer-result';
  $('next-button').hidden = true;
  $('answers').innerHTML = question.options.map((option, index) => `
    <button class="answer" data-index="${index}"><span class="answer-letter">${letters[index]}</span><span>${option}</span></button>
  `).join('');
  document.querySelectorAll('.answer').forEach((button) => button.addEventListener('click', () => selectAnswer(Number(button.dataset.index))));
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;
  const question = questions[current];
  const buttons = [...document.querySelectorAll('.answer')];
  buttons.forEach((button) => { button.disabled = true; });
  buttons[question.correct].classList.add('correct');
  const result = $('answer-result');
  if (index === question.correct) {
    score += 1;
    result.textContent = `✓ Правильно! ${letters[question.correct]}) ${question.options[question.correct]}`;
    result.classList.add('is-correct');
  } else {
    buttons[index].classList.add('wrong');
    result.textContent = `Правильный ответ: ${letters[question.correct]}) ${question.options[question.correct]}`;
    result.classList.add('is-wrong');
  }
  $('score').textContent = score;
  $('next-button').hidden = false;
}

function finishQuiz() {
  const wrong = questions.length - score;
  $('final-score').textContent = score;
  $('correct-count').textContent = score;
  $('wrong-count').textContent = wrong;
  $('percent').textContent = `${Math.round(score / questions.length * 100)}%`;
  $('final-message').textContent = score === 8 ? 'Невероятно! Настоящие знатоки Нового года!' : score >= 6 ? 'Отличный результат!' : score >= 4 ? 'Хорошая попытка!' : 'Не расстраивайтесь, Новый год всё равно будет волшебным!';
  createConfetti();
  showScreen('final');
}

function createSnow() {
  const container = $('snow');
  for (let i = 0; i < 55; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'flake'; flake.textContent = Math.random() > .5 ? '•' : '✦';
    flake.style.left = `${Math.random() * 100}%`; flake.style.fontSize = `${5 + Math.random() * 11}px`;
    flake.style.animationDuration = `${6 + Math.random() * 9}s`; flake.style.animationDelay = `${Math.random() * -14}s`; flake.style.setProperty('--drift', `${-60 + Math.random() * 120}px`);
    container.appendChild(flake);
  }
}

function createConfetti() {
  const container = $('confetti'); container.innerHTML = '';
  for (let i = 0; i < 50; i += 1) {
    const bit = document.createElement('i'); bit.style.left = `${Math.random() * 100}%`; bit.style.background = ['#f7c95e', '#41d7a1', '#ef5962', '#8eb8ff'][i % 4]; bit.style.animationDelay = `${Math.random() * 1.8}s`; bit.style.animationDuration = `${2.5 + Math.random() * 2}s`; bit.style.setProperty('--x', `${-120 + Math.random() * 240}px`); container.appendChild(bit);
  }
}

$('start-button').addEventListener('click', () => { current = 0; score = 0; renderQuestion(); showScreen('quiz'); });
$('next-button').addEventListener('click', () => { current += 1; current < questions.length ? renderQuestion() : finishQuiz(); });
$('restart-button').addEventListener('click', () => { current = 0; score = 0; showScreen('start'); });
$('fullscreen-button').addEventListener('click', () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); });
createSnow();
