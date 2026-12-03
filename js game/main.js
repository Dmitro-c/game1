// Общие функции (работают через контекст this при вызове как метод объекта)
function renderHPText() {
  this.elHP.innerText = this.damageHP + ' / ' + this.defaultHP;
}

function renderProgressbarHP() {
  const percent = (this.damageHP / this.defaultHP) * 100;

  this.elProgressbar.style.width = percent + '%';
  this.elProgressbar.classList.remove('low', 'critical');

  if (percent < 20) {
    this.elProgressbar.classList.add('critical');
  } else if (percent < 60) {
    this.elProgressbar.classList.add('low');
  }
}

function renderHP() {
  this.renderHPText();
  this.renderProgressbarHP();
}

function changeHP(count) {
  this.damageHP -= count;

  if (this.damageHP <= 0) {
    this.damageHP = 0;
    alert('Бедный ' + this.name + ' проиграл бой!');
    disableButtons();
  }

  this.renderHP();
}

// Первый персонаж
const character = {
  name: 'Pikachu',
  defaultHP: 100,
  damageHP: 100,
  elHP: document.getElementById('health-character'),
  elProgressbar: document.getElementById('progressbar-character'),
  renderHPText,
  renderProgressbarHP,
  renderHP,
  changeHP,
};

// Второй персонаж (соперник)
const enemy = {
  name: 'Charmander',
  defaultHP: 100,
  damageHP: 100,
  elHP: document.getElementById('health-enemy'),
  elProgressbar: document.getElementById('progressbar-enemy'),
  renderHPText,
  renderProgressbarHP,
  renderHP,
  changeHP,
};

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function disableButtons() {
  const btnKick = document.getElementById('btn-kick');
  const btnSpecial = document.getElementById('btn-special');

  if (btnKick) btnKick.disabled = true;
  if (btnSpecial) btnSpecial.disabled = true;
}

function makeKick(enemyMin, enemyMax, charMin = 5, charMax = 20) {
  enemy.changeHP(random(enemyMin, enemyMax));

  if (enemy.damageHP > 0) {
    character.changeHP(random(charMin, charMax));
  }
}

// Первичная отрисовка
character.renderHP();
enemy.renderHP();

// Кнопка 1: обычный удар
const $btnKick = document.getElementById('btn-kick');
if ($btnKick) {
  $btnKick.addEventListener('click', function () {
    makeKick(10, 25);
  });
}

// Кнопка 2: особый удар
const $btnSpecial = document.getElementById('btn-special');
if ($btnSpecial) {
  $btnSpecial.addEventListener('click', function () {
    makeKick(20, 40, 10, 25);
  });
}