const character = {
  name: 'Pikachu',
  defaultHP: 100,
  damageHP: 100,
  elHP: document.getElementById('health-character'),
  elProgressbar: document.getElementById('progressbar-character'),
};

const enemy = {
  name: 'Charmander',
  defaultHP: 100,
  damageHP: 100,
  elHP: document.getElementById('health-enemy'),
  elProgressbar: document.getElementById('progressbar-enemy'),
};

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function renderHPText(person) {
  person.elHP.innerText = person.damageHP + ' / ' + person.defaultHP;
}

function renderProgressbarHP(person) {
  const percent = (person.damageHP / person.defaultHP) * 100;
  
  person.elProgressbar.style.width = percent + '%';

  person.elProgressbar.classList.remove('low', 'critical');

  if (percent < 20) {
    person.elProgressbar.classList.add('critical');
  } else if (percent < 60) {
    person.elProgressbar.classList.add('low');
  }
}

function renderHP(person) {
  renderHPText(person);
  renderProgressbarHP(person);
}

function changeHP(count, person) {
  person.damageHP -= count;

  if (person.damageHP <= 0) {
    person.damageHP = 0;
    alert('Бедный ' + person.name + ' проиграл бой!');
    disableButtons();
  }

  renderHP(person);
}

function disableButtons() {
  const btnKick = document.getElementById('btn-kick');
  const btnSpecial = document.getElementById('btn-special');
  
  if (btnKick) btnKick.disabled = true;
  if (btnSpecial) btnSpecial.disabled = true;
}

function makeKick(enemyMin, enemyMax, charMin = 5, charMax = 20) {
  changeHP(random(enemyMin, enemyMax), enemy);
  
  if (enemy.damageHP > 0) {
    changeHP(random(charMin, charMax), character);
  }
}

renderHP(character);
renderHP(enemy);

const $btnKick = document.getElementById('btn-kick');
$btnKick.addEventListener('click', function () {
  makeKick(10, 25);
});

const $btnSpecial = document.getElementById('btn-special');
if ($btnSpecial) {
  $btnSpecial.addEventListener('click', function () {
    makeKick(20, 40, 10, 25);
  });
}