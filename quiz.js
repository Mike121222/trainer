/**
 * quiz.js — Общий движок викторины.
 * Подключается после anatomy.js (или surgery.js, nursing.js, latin.js).
 * Ожидаемая глобальная переменная: QUESTIONS — массив объектов:
 *   { question, options: [a,b,c,d], correct: 0..3, explanation }
 */
(function () {
  'use strict';

  if (typeof QUESTIONS === 'undefined' || !Array.isArray(QUESTIONS) || QUESTIONS.length === 0) {
    document.body.innerHTML =
      '<div style="text-align:center;padding:60px 20px;color:#e63946;font-size:18px;">' +
      '<h2>Ошибка загрузки вопросов</h2>' +
      '<p>Файл с вопросами не найден или пуст.</p></div>';
    return;
  }

  const TOTAL = QUESTIONS.length;
  let index = 0;
  let score = 0;
  let answered = false;

  const $body     = document.getElementById('quizBody');
  const $results  = document.getElementById('results');
  const $qText    = document.getElementById('questionText');
  const $opts     = document.getElementById('optionsContainer');
  const $feedback = document.getElementById('feedback');
  const $btnNext  = document.getElementById('btnNext');
  const $cur      = document.getElementById('currentQ');
  const $total    = document.getElementById('totalQ');
  const $progress = document.getElementById('progressFill');
  const $scoreCircle = document.getElementById('scoreCircle');
  const $scoreText    = document.getElementById('scoreText');
  const $scoreComment = document.getElementById('scoreComment');

  $total.textContent = TOTAL;

  const LETTERS = ['A', 'B', 'C', 'D'];

  function renderQuestion() {
    answered = false;
    const q = QUESTIONS[index];
    $cur.textContent = index + 1;
    $progress.style.width = ((index) / TOTAL * 100) + '%';
    $qText.textContent = q.question;
    $opts.innerHTML = '';
    $feedback.className = 'feedback';
    $feedback.textContent = '';
    $btnNext.disabled = true;

    q.options.forEach(function (opt, i) {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.innerHTML = '<span class="letter">' + LETTERS[i] + '</span> ' + escapeHtml(opt);
      btn.addEventListener('click', function () { selectAnswer(i, btn); });
      $opts.appendChild(btn);
    });
  }

  function selectAnswer(chosen, btn) {
    if (answered) return;
    answered = true;

    const q = QUESTIONS[index];
    const allBtns = $opts.querySelectorAll('.option-btn');
    const isCorrect = chosen === q.correct;

    if (isCorrect) score++;

    allBtns.forEach(function (b, i) {
      b.classList.add('disabled');
      if (i === q.correct) b.classList.add('correct');
      if (i === chosen && !isCorrect) b.classList.add('wrong');
    });

    // Feedback
    $feedback.className = 'feedback show ' + (isCorrect ? 'correct-fb' : 'wrong-fb');
    $feedback.innerHTML = '<strong>' + (isCorrect ? 'Верно!' : 'Неверно.') + '</strong><br>' + q.explanation;

    $btnNext.disabled = false;
    if (index === TOTAL - 1) $btnNext.textContent = 'Результат';
  }

  function showResults() {
    $body.style.display = 'none';
    $btnNext.style.display = 'none';
    $results.style.display = 'block';

    const pct = Math.round((score / TOTAL) * 100);
    $scoreCircle.textContent = pct + '%';

    let cls, comment;
    if (pct >= 90) { cls = 'excellent'; comment = 'Отличный результат! Вы прекрасно знаете материал.'; }
    else if (pct >= 70) { cls = 'good'; comment = 'Хороший результат! Небольшие пробелы есть, но в целом крепко.'; }
    else if (pct >= 50) { cls = 'average'; comment = 'Удовлетворительно. Рекомендуется повторить материал.'; }
    else { cls = 'poor'; comment = 'Нужно серьёзно подготовиться. Повторите раздел и попробуйте снова.'; }

    $scoreCircle.className = 'score-circle ' + cls;
    $scoreText.textContent = 'Правильных ответов: ' + score + ' из ' + TOTAL;
    $scoreComment.textContent = comment;
  }

  function restart() {
    index = 0;
    score = 0;
    $body.style.display = 'block';
    $btnNext.style.display = '';
    $btnNext.textContent = 'Далее →';
    $results.style.display = 'none';
    renderQuestion();
  }

  $btnNext.addEventListener('click', function () {
    index++;
    if (index < TOTAL) {
      renderQuestion();
    } else {
      showResults();
    }
  });

  document.getElementById('btnRestart').addEventListener('click', restart);

  // Keyboard: Enter to continue
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && answered) {
      $btnNext.click();
    }
  });

  // Start
  renderQuestion();
})();

function escapeHtml(t) {
  var d = document.createElement('div');
  d.textContent = t;
  return d.innerHTML;
}
