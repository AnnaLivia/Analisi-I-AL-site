(function () {
  'use strict';

  var stages = {
    0: {
      title: 'Divisione',
      note: 'Separare il termine polinomiale dalla parte propria.',
      equation: '∫ <span class="frac"><span class="frac-num">x²+2x+3</span><span class="frac-den">x²−x−2</span></span> dx',
      detail: '<p>Poiché i gradi coincidono, la divisione produce:</p><div class="detail-equation"><span class="frac"><span class="frac-num">x²+2x+3</span><span class="frac-den">x²−x−2</span></span> = 1 + <span class="frac"><span class="frac-num">3x+5</span><span class="frac-den">x²−x−2</span></span></div><p>Si integra quindi il termine costante e si conserva una frazione propria.</p>'
    },
    1: {
      title: 'Fattorizzazione',
      note: 'Fattorizzare il denominatore reale.',
      equation: '∫ [1 + <span class="frac"><span class="frac-num">3x+5</span><span class="frac-den">x²−x−2</span></span>] dx',
      detail: '<p>Il denominatore si fattorizza perché:</p><div class="detail-equation">x²−x−2 = (x−2)(x+1)</div><p>I fattori lineari sono distinti; la parte propria è quindi pronta per i fratti semplici.</p>'
    },
    2: {
      title: 'Fratti semplici',
      note: 'Determinare i coefficienti dell’identità di polinomi.',
      equation: '∫ [1 + <span class="frac"><span class="frac-num">A</span><span class="frac-den">x−2</span></span> + <span class="frac"><span class="frac-num">B</span><span class="frac-den">x+1</span></span>] dx',
      detail: '<p>Imponendo l’identità:</p><div class="detail-equation">3x+5 = A(x+1)+B(x−2)</div><p>Da <span class="math">x=2</span> e <span class="math">x=−1</span> si ottiene <span class="math">A=<span class="frac"><span class="frac-num">11</span><span class="frac-den">3</span></span></span> e <span class="math">B=−<span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span></span>.</p>'
    },
    3: {
      title: 'Integrazione',
      note: 'Applicare le primitive elementari e sommare i contributi.',
      equation: '∫ <span class="frac"><span class="frac-num">x²+2x+3</span><span class="frac-den">x²−x−2</span></span> dx',
      detail: '<p>La primitiva è:</p><div class="detail-equation">x + <span class="frac"><span class="frac-num">11</span><span class="frac-den">3</span></span>ln|x−2| − <span class="frac"><span class="frac-num">2</span><span class="frac-den">3</span></span>ln|x+1| + C</div><p>La costante arbitraria raccoglie le costanti dei singoli addendi.</p>'
    }
  };

  var stageButtons = Array.prototype.slice.call(document.querySelectorAll('.rational-step'));
  var stageTitle = document.getElementById('example-stage-title');
  var stageNote = document.getElementById('example-stage-note');
  var equation = document.getElementById('example-equation');
  var detail = document.getElementById('example-detail');

  function selectStage(stage) {
    var selected = stages[stage];
    stageButtons.forEach(function (button) {
      var active = Number(button.dataset.exampleStage) === stage;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    stageTitle.textContent = selected.title;
    stageNote.textContent = selected.note;
    equation.innerHTML = selected.equation;
    detail.innerHTML = selected.detail;
  }

  stageButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      selectStage(Number(button.dataset.exampleStage));
    });
  });

  document.querySelectorAll('.quiz-card').forEach(function (card) {
    card.querySelectorAll('button').forEach(function (button) {
      button.addEventListener('click', function () {
        card.querySelectorAll('button').forEach(function (candidate) {
          candidate.classList.remove('selected', 'wrong');
        });
        var feedback = card.querySelector('.quiz-feedback');
        button.classList.add('selected');
        if (button.dataset.choice === card.dataset.answer) {
          feedback.textContent = 'Corretto. ' + card.dataset.explanation;
          feedback.className = 'quiz-feedback correct';
        } else {
          button.classList.add('wrong');
          feedback.textContent = 'Conclusione non corretta: ricontrollare la fase algebrica indicata.';
          feedback.className = 'quiz-feedback';
        }
      });
    });
  });
}());
